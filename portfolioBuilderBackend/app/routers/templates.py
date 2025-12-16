from fastapi import APIRouter, Depends, HTTPException
from app.services.template_engine import TemplateEngine
from app.services.auth_service import get_current_user

router = APIRouter(prefix="/templates", tags=["Templates"])

@router.get("")
async def list_templates(current_user = Depends(get_current_user)):
    """Get all available templates"""
    engine = TemplateEngine()
    templates = engine.get_available_templates()
    return {"templates": templates}

@router.get("/{template_id}")
async def get_template_details(template_id: str, current_user = Depends(get_current_user)):
    """Get specific template details"""
    engine = TemplateEngine()
    templates = engine.get_available_templates()
    template = next((t for t in templates if t['id'] == template_id), None)
    if not template:
        raise HTTPException(status_code=404, detail="Template not found")
    return template