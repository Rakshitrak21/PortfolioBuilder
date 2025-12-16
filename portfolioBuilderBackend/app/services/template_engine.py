import os
import json
from jinja2 import Environment, FileSystemLoader, select_autoescape
from typing import Dict, List
from app.schemas.portfolio import SiteData, StyleConfig


class TemplateEngine:
    def __init__(self, templates_dir: str = "app/templates/site_templates"):
        self.templates_dir = templates_dir
        self.env = Environment(
            loader=FileSystemLoader(templates_dir),
            autoescape=select_autoescape(['html', 'xml'])
        )

    def get_available_templates(self) -> List[Dict]:
        """Get list of all available templates"""
        templates = []
        for folder in os.listdir(self.templates_dir):
            meta_path = os.path.join(self.templates_dir, folder, "meta.json")
            if os.path.exists(meta_path):
                with open(meta_path, 'r') as f:
                    meta = json.load(f)
                    meta['id'] = folder
                    templates.append(meta)
        return templates

    def render_template(self, template_id: str, site_data: SiteData, styles: StyleConfig) -> Dict[str, str]:
        """Render template with user data and styles"""
        template_path = f"{template_id}/"

        # Render HTML
        html_template = self.env.get_template(f"{template_path}index.html.jinja2")
        html = html_template.render(
            **site_data.dict(),
            styles=styles.dict()
        )

        # Render CSS
        css_template = self.env.get_template(f"{template_path}styles.css.jinja2")
        css = css_template.render(styles=styles.dict())

        # Load JS
        js_path = os.path.join(self.templates_dir, template_id, "script.js")
        js = ""
        if os.path.exists(js_path):
            with open(js_path, 'r') as f:
                js = f.read()

        return {
            "html": html,
            "css": css,
            "js": js
        }