from fastapi import APIRouter, Depends, HTTPException
from fastapi.responses import FileResponse
from app.services.template_engine import TemplateEngine
from app.services.pdf_generator import PDFGenerator
from app.services.file_manager import FileManager
from app.services.auth_service import get_current_user
from app.schemas.portfolio import GenerateRequest
from jinja2 import Environment, FileSystemLoader
import os
import uuid

router = APIRouter(tags=["Generator"])


@router.post("/generate-preview")
async def generate_preview(
        request: GenerateRequest,
        current_user=Depends(get_current_user)
):
    """Generate HTML preview"""
    engine = TemplateEngine()
    rendered = engine.render_template(
        request.template_id,
        request.site_data,
        request.styles
    )

    # Combine HTML, CSS, JS
    full_html = f"""
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{request.site_data.name} - Portfolio</title>
    <style>{rendered['css']}</style>
</head>
<body>
    {rendered['html']}
    <script>{rendered['js']}</script>
</body>
</html>
    """

    return {"html": full_html}


@router.post("/generate/portfolio")
async def generate_portfolio(
        request: GenerateRequest,
        current_user=Depends(get_current_user)
):
    """Generate portfolio ZIP"""
    engine = TemplateEngine()
    rendered = engine.render_template(
        request.template_id,
        request.site_data,
        request.styles
    )

    # Create output directory
    output_id = str(uuid.uuid4())
    output_dir = f"outputs/{output_id}"
    os.makedirs(output_dir, exist_ok=True)

    # Create portfolio files
    FileManager.create_portfolio_structure(
        rendered['html'],
        rendered['css'],
        rendered['js'],
        output_dir
    )

    # Create ZIP
    zip_path = f"{output_dir}/portfolio.zip"
    FileManager.create_zip([
        (os.path.join(output_dir, 'index.html'), 'index.html'),
        (os.path.join(output_dir, 'styles.css'), 'styles.css'),
        (os.path.join(output_dir, 'script.js'), 'script.js'),
    ], zip_path)

    return FileResponse(
        zip_path,
        media_type="application/zip",
        filename="portfolio.zip"
    )


@router.post("/generate/resume")
async def generate_resume(
        request: GenerateRequest,
        current_user=Depends(get_current_user)
):
    """Generate resume PDF"""
    output_id = str(uuid.uuid4())
    output_dir = f"outputs/{output_id}"
    os.makedirs(output_dir, exist_ok=True)

    pdf_path = os.path.join(output_dir, "resume.pdf")

    generator = PDFGenerator()
    await generator.generate_resume_pdf(request.site_data, pdf_path)

    return FileResponse(
        pdf_path,
        media_type="application/pdf",
        filename="resume.pdf"
    )


@router.post("/generate/readme")
async def generate_readme(
        request: GenerateRequest,
        current_user=Depends(get_current_user)
):
    """Generate README.md"""
    env = Environment(loader=FileSystemLoader("app/templates"))
    template = env.get_template("readme_template.md.jinja2")
    readme = template.render(**request.site_data.dict())

    output_id = str(uuid.uuid4())
    output_dir = f"outputs/{output_id}"
    os.makedirs(output_dir, exist_ok=True)

    readme_path = os.path.join(output_dir, "README.md")
    with open(readme_path, 'w', encoding='utf-8') as f:
        f.write(readme)

    return FileResponse(
        readme_path,
        media_type="text/markdown",
        filename="README.md"
    )


@router.post("/generate/cover-letter")
async def generate_cover_letter(
        request: GenerateRequest,
        company: str = "Company Name",
        role: str = "Position",
        current_user=Depends(get_current_user)
):
    """Generate cover letter PDF"""
    output_id = str(uuid.uuid4())
    output_dir = f"outputs/{output_id}"
    os.makedirs(output_dir, exist_ok=True)

    pdf_path = os.path.join(output_dir, "cover_letter.pdf")

    generator = PDFGenerator()
    await generator.generate_cover_letter_pdf(request.site_data, company, role, pdf_path)

    return FileResponse(
        pdf_path,
        media_type="application/pdf",
        filename="cover_letter.pdf"
    )