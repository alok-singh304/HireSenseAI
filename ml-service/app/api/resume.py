from fastapi import APIRouter, File, UploadFile, Form, HTTPException
from pydantic import BaseModel
import io
import PyPDF2

from app.services.nlp_service import NLPService

router = APIRouter()

class AnalyzeResponse(BaseModel):
    score: int
    resume_skills: list[str]
    job_skills: list[str]
    matching_skills: list[str]
    missing_skills: list[str]
    word_count: int
    recommendation: str

@router.post("/analyze-resume", response_model=AnalyzeResponse)
async def analyze_resume(
    file: UploadFile = File(...),
    job_description: str = Form(...)
):
    if not file.filename.endswith('.pdf'):
        raise HTTPException(status_code=400, detail="Only PDF files are supported")

    try:
        # Read PDF content
        contents = await file.read()
        pdf_reader = PyPDF2.PdfReader(io.BytesIO(contents))
        
        resume_text = ""
        for page in pdf_reader.pages:
            resume_text += page.extract_text() + " "
            
        if not resume_text.strip():
            raise HTTPException(status_code=400, detail="Could not extract text from the PDF")

        # Analyze
        result = NLPService.analyze_resume(resume_text, job_description)
        
        return result
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
