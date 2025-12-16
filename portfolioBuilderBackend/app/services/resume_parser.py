import pdfplumber
from docx import Document
import pytesseract
from PIL import Image
import re
from typing import List
from app.schemas.portfolio import SiteData, Experience, Education, Project, SocialLinks


class ResumeParser:
    def __init__(self, file_path: str, file_type: str):
        self.file_path = file_path
        self.file_type = file_type
        self.raw_text = ""

    def extract_text(self) -> str:
        """Extract text from file"""
        if self.file_type == "pdf":
            return self._extract_from_pdf()
        elif self.file_type in ["docx", "doc"]:
            return self._extract_from_docx()
        elif self.file_type in ["png", "jpg", "jpeg"]:
            return self._extract_from_image()
        else:
            raise ValueError("Unsupported file type")

    def _extract_from_pdf(self) -> str:
        text = ""
        with pdfplumber.open(self.file_path) as pdf:
            for page in pdf.pages:
                text += page.extract_text() or ""
        return text

    def _extract_from_docx(self) -> str:
        doc = Document(self.file_path)
        return "\n".join([para.text for para in doc.paragraphs])

    def _extract_from_image(self) -> str:
        image = Image.open(self.file_path)
        return pytesseract.image_to_string(image)

    def parse(self) -> SiteData:
        """Parse resume and extract structured data"""
        self.raw_text = self.extract_text()

        return SiteData(
            name=self._extract_name(),
            title=self._extract_title(),
            bio=self._extract_bio(),
            email=self._extract_email(),
            phone=self._extract_phone(),
            location=self._extract_location(),
            skills=self._extract_skills(),
            experience=self._extract_experience(),
            education=self._extract_education(),
            projects=self._extract_projects(),
            social=self._extract_social_links()
        )

    def _extract_name(self) -> str:
        lines = self.raw_text.split('\n')
        for line in lines[:5]:
            if line.strip() and len(line.strip()) > 3 and '@' not in line:
                return line.strip()
        return "Your Name"

    def _extract_title(self) -> str:
        keywords = ['developer', 'engineer', 'designer', 'manager', 'analyst']
        lines = self.raw_text.lower().split('\n')
        for line in lines[:10]:
            for keyword in keywords:
                if keyword in line:
                    return line.strip().title()
        return "Professional Title"

    def _extract_bio(self) -> str:
        lines = self.raw_text.split('\n')
        for i, line in enumerate(lines):
            if any(word in line.lower() for word in ['summary', 'about', 'profile']):
                bio_lines = []
                for j in range(i + 1, min(i + 6, len(lines))):
                    if lines[j].strip():
                        bio_lines.append(lines[j].strip())
                if bio_lines:
                    return ' '.join(bio_lines)
        return "Professional summary"

    def _extract_email(self) -> str:
        email_pattern = r'\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b'
        match = re.search(email_pattern, self.raw_text)
        return match.group(0) if match else "email@example.com"

    def _extract_phone(self) -> str:
        phone_pattern = r'(\+\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}'
        match = re.search(phone_pattern, self.raw_text)
        return match.group(0) if match else ""

    def _extract_location(self) -> str:
        lines = self.raw_text.split('\n')
        for line in lines[:10]:
            if ',' in line and len(line) < 50:
                return line.strip()
        return ""

    def _extract_skills(self) -> List[str]:
        skills_section = ""
        lines = self.raw_text.split('\n')

        for i, line in enumerate(lines):
            if 'skill' in line.lower():
                for j in range(i + 1, min(i + 10, len(lines))):
                    if 'experience' not in lines[j].lower():
                        skills_section += lines[j] + " "
                    else:
                        break
                break

        skills = []
        for sep in [',', '•', '|', ';']:
            if sep in skills_section:
                skills = [s.strip() for s in skills_section.split(sep) if s.strip()]
                break

        return [s for s in skills[:15] if len(s) > 2]

    def _extract_experience(self) -> List[Experience]:
        experiences = [
            Experience(
                company="Company Name",
                position="Position Title",
                duration="2020 - Present",
                description="Job description"
            )
        ]
        return experiences

    def _extract_education(self) -> List[Education]:
        education = [
            Education(
                institution="University Name",
                degree="Degree Name",
                duration="2016 - 2020"
            )
        ]
        return education

    def _extract_projects(self) -> List[Project]:
        projects = [
            Project(
                title="Sample Project",
                description="Project description",
                technologies=["Python", "React"]
            )
        ]
        return projects

    def _extract_social_links(self) -> SocialLinks:
        github = linkedin = website = ""

        github_pattern = r'github\.com/[\w-]+'
        linkedin_pattern = r'linkedin\.com/in/[\w-]+'

        github_match = re.search(github_pattern, self.raw_text.lower())
        linkedin_match = re.search(linkedin_pattern, self.raw_text.lower())

        if github_match:
            github = "https://" + github_match.group(0)
        if linkedin_match:
            linkedin = "https://" + linkedin_match.group(0)

        return SocialLinks(github=github, linkedin=linkedin, website=website)