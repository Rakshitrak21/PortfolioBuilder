from fastapi import APIRouter, UploadFile, File, Depends, HTTPException
from app.services.resume_parser import ResumeParser
from app.services.auth_service import get_current_user
from app.schemas.portfolio import ParsedResumeResponse
import os
import uuid

router = APIRouter(prefix="/parse-resume", tags=["Resume Parser"])


@router.post("", response_model=ParsedResumeResponse)
async def parse_resume(
        file: UploadFile = File(...),
        current_user=Depends(get_current_user)
):
    """Upload and parse resume"""
    # Validate file type
    allowed_extensions = ['pdf', 'docx', 'doc', 'png', 'jpg', 'jpeg']
    file_ext = file.filename.split('.')[-1].lower()

    if file_ext not in allowed_extensions:
        raise HTTPException(status_code=400, detail="Unsupported file type")

    # Save file temporarily
    upload_dir = "uploads"
    os.makedirs(upload_dir, exist_ok=True)

    file_id = str(uuid.uuid4())
    file_path = os.path.join(upload_dir, f"{file_id}.{file_ext}")

    with open(file_path, "wb") as f:
        content = await file.read()
        f.write(content)

    try:
        # Parse resume
        parser = ResumeParser(file_path, file_ext)
        parsed_data = parser.parse()

        return ParsedResumeResponse(
            parsed_data=parsed_data,
            raw_text=parser.raw_text
        )
    finally:
        # Cleanup
        if os.path.exists(file_path):
            os.remove(file_path)