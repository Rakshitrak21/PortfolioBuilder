from pydantic import BaseModel
from typing import List, Optional

class SocialLinks(BaseModel):
    github: Optional[str] = ""
    linkedin: Optional[str] = ""
    website: Optional[str] = ""
    twitter: Optional[str] = ""

class Experience(BaseModel):
    company: str
    position: str
    duration: str
    description: str
    location: Optional[str] = ""

class Education(BaseModel):
    institution: str
    degree: str
    duration: str
    description: Optional[str] = ""

class Project(BaseModel):
    title: str
    description: str
    technologies: List[str] = []
    link: Optional[str] = ""
    github: Optional[str] = ""
    image: Optional[str] = ""

class SiteData(BaseModel):
    name: str
    title: str
    bio: str
    email: str
    phone: Optional[str] = ""
    location: Optional[str] = ""
    profileImage: Optional[str] = ""
    skills: List[str] = []
    experience: List[Experience] = []
    education: List[Education] = []
    projects: List[Project] = []
    social: SocialLinks = SocialLinks()

class StyleConfig(BaseModel):
    primaryColor: str = "#3b82f6"
    backgroundColor: str = "#ffffff"
    textColor: str = "#1f2937"
    fontFamily: str = "Inter"
    fontSize: str = "16px"
    darkMode: bool = False
    accentColor: Optional[str] = "#10b981"

class GenerateRequest(BaseModel):
    site_data: SiteData
    template_id: str
    styles: StyleConfig

class ParsedResumeResponse(BaseModel):
    parsed_data: SiteData
    raw_text: str