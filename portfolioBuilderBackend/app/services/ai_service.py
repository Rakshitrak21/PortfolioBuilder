import openai
import json
from typing import Dict, Any
from app.config import get_settings
from app.schemas.portfolio import SiteData, StyleConfig
from app.schemas.ai_command import AIResponse, AIAction

settings = get_settings()
openai.api_key = settings.OPENAI_API_KEY


class AIService:
    def __init__(self):
        self.client = openai.OpenAI(api_key=settings.OPENAI_API_KEY)

    def process_command(self, command: str, site_data: SiteData, styles: StyleConfig) -> AIResponse:
        """Process AI command and return actions"""
        prompt = f"""
You are an AI assistant that helps edit portfolio websites.

Current site data: {json.dumps(site_data.dict(), indent=2)}
Current styles: {json.dumps(styles.dict(), indent=2)}

User command: "{command}"

Return ONLY valid JSON with this structure:
{{
  "actions": [
    {{
      "type": "set_style|update_content|swap_items",
      "path": "field.path",
      "value": "new_value",
      "index": 0,
      "target_index": 1
    }}
  ],
  "explanation": "What was changed"
}}

Examples:
- "Make header dark" → {{"type": "set_style", "path": "primaryColor", "value": "#1f2937"}}
- "Change font to Poppins" → {{"type": "set_style", "path": "fontFamily", "value": "Poppins"}}
"""

        try:
            response = self.client.chat.completions.create(
                model="gpt-4",
                messages=[
                    {"role": "system", "content": "You generate JSON for portfolio editing."},
                    {"role": "user", "content": prompt}
                ],
                temperature=0.7
            )

            result = json.loads(response.choices[0].message.content)

            # Apply actions
            updated_data = site_data.dict()
            updated_styles = styles.dict()

            for action in result['actions']:
                if action['type'] == 'set_style':
                    self._set_nested_value(updated_styles, action['path'], action['value'])
                elif action['type'] == 'update_content':
                    self._set_nested_value(updated_data, action['path'], action['value'])

            return AIResponse(
                actions=[AIAction(**a) for a in result['actions']],
                explanation=result.get('explanation', 'Changes applied'),
                updated_data=SiteData(**updated_data),
                updated_styles=StyleConfig(**updated_styles)
            )

        except Exception as e:
            return AIResponse(
                actions=[],
                explanation=f"Error: {str(e)}",
                updated_data=site_data,
                updated_styles=styles
            )

    def _set_nested_value(self, obj: Dict, path: str, value: Any):
        """Set nested dictionary value"""
        keys = path.split('.')
        for key in keys[:-1]:
            obj = obj[key]
        obj[keys[-1]] = value