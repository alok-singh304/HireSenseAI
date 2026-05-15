import re
from typing import List, Dict

# Mock dictionary of common tech skills for keyword matching
# In a production environment, this would use a robust NLP model like spaCy 
# with custom NER (Named Entity Recognition) to extract skills.
COMMON_SKILLS = set([
    "python", "java", "javascript", "react", "node.js", "express", "mongodb",
    "sql", "aws", "docker", "kubernetes", "machine learning", "fastapi",
    "html", "css", "typescript", "c++", "c#", "git", "agile", "scrum",
    "tensorflow", "pytorch", "nlp", "computer vision", "data analysis"
])

class NLPService:
    @staticmethod
    def extract_text_skills(text: str) -> set:
        """Extracts skills from text based on keyword matching."""
        text_lower = text.lower()
        # Simple tokenization by word boundaries
        words = set(re.findall(r'\b[\w\.\+#]+\b', text_lower))
        
        # Check against common skills
        found_skills = set()
        for skill in COMMON_SKILLS:
            # Handle multi-word skills like 'machine learning'
            if " " in skill:
                if skill in text_lower:
                    found_skills.add(skill)
            else:
                if skill in words:
                    found_skills.add(skill)
                    
        return found_skills

    @staticmethod
    def analyze_resume(resume_text: str, job_description: str) -> Dict:
        """Compares resume text against job description and calculates ATS score."""
        
        resume_skills = NLPService.extract_text_skills(resume_text)
        job_skills = NLPService.extract_text_skills(job_description)
        
        word_count = len(resume_text.split())

        if not job_skills:
            return {
                "score": 0,
                "resume_skills": list(resume_skills),
                "job_skills": [],
                "missing_skills": [],
                "matching_skills": [],
                "word_count": word_count,
                "recommendation": "Please provide a more detailed job description with specific skills (e.g. React, Python)."
            }

        # Calculate matches
        matching_skills = resume_skills.intersection(job_skills)
        missing_skills = job_skills.difference(resume_skills)
        
        # Calculate score (weighted heavily on skill match for ATS)
        score = int((len(matching_skills) / len(job_skills)) * 100) if job_skills else 0
        
        # Keyword density logic (mock)
        
        recommendation = ""
        if score >= 80:
            recommendation = "Excellent match! Your resume is highly optimized for this role."
        elif score >= 50:
            recommendation = "Good match, but consider adding some of the missing keywords to improve your chances."
        else:
            recommendation = "Low match. You should significantly tailor your resume to highlight the missing skills."

        return {
            "score": score,
            "resume_skills": list(resume_skills),
            "job_skills": list(job_skills),
            "matching_skills": list(matching_skills),
            "missing_skills": list(missing_skills),
            "word_count": word_count,
            "recommendation": recommendation
        }
