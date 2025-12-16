from playwright.async_api import async_playwright
from jinja2 import Environment, FileSystemLoader
from app.schemas.portfolio import SiteData


class PDFGenerator:
    def __init__(self):
        self.env = Environment(loader=FileSystemLoader("app/templates"))

    async def generate_resume_pdf(self, site_data: SiteData, output_path: str):
        """Generate resume PDF from template"""
        template = self.env.get_template("resume_template.html.jinja2")
        html = template.render(**site_data.dict())

        async with async_playwright() as p:
            browser = await p.chromium.launch()
            page = await browser.new_page()
            await page.set_content(html)
            await page.pdf(path=output_path, format='A4', print_background=True)
            await browser.close()

    async def generate_cover_letter_pdf(self, site_data: SiteData, company: str, role: str, output_path: str):
        """Generate cover letter PDF"""
        template = self.env.get_template("cover_letter_template.html.jinja2")
        html = template.render(
            name=site_data.name,
            email=site_data.email,
            phone=site_data.phone,
            company=company,
            role=role
        )

        async with async_playwright() as p:
            browser = await p.chromium.launch()
            page = await browser.new_page()
            await page.set_content(html)
            await page.pdf(path=output_path, format='A4', print_background=True)
            await browser.close()