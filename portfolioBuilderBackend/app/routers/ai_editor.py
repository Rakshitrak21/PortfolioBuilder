from fastapi import APIRouter, Depends
from app.services.ai_service import AIService
from app.services.auth_service import get_current_user
from app.schemas.ai_command import AICommand, AIResponse

router = APIRouter(prefix="/ai-edit", tags=["AI Editor"])

@router.post("", response_model=AIResponse)
async def process_ai_command(
    command_data: AICommand,
    current_user = Depends(get_current_user)
):
    """Process AI editing command"""
    ai_service = AIService()
    result = ai_service.process_command(
        command_data.command,
        command_data.site_data,
        command_data.styles
    )
    return result