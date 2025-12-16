from pydantic import BaseModel
from typing import List, Any, Optional
from app.schemas.portfolio import SiteData, StyleConfig

class AICommand(BaseModel):
    command: str
    site_data: SiteData
    styles: StyleConfig

class AIAction(BaseModel):
    type: str
    path: str
    value: Any
    index: Optional[int] = None
    target_index: Optional[int] = None

class AIResponse(BaseModel):
    actions: List[AIAction]
    explanation: str
    updated_data: Optional[SiteData] = None
    updated_styles: Optional[StyleConfig] = None