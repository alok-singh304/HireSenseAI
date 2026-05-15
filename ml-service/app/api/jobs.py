from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
import random

router = APIRouter()

class JobRecommendationRequest(BaseModel):
    skills: list[str]
    experience_level: str = "entry"

class JobRecommendationResponse(BaseModel):
    recommendations: list[dict]
    skill_gaps: list[str]

# Mock Database of Jobs
JOBS_DB = [
    {"title": "Frontend Developer", "required_skills": ["react", "javascript", "html", "css", "tailwind"]},
    {"title": "Backend Engineer", "required_skills": ["node.js", "express", "mongodb", "sql", "python"]},
    {"title": "Full Stack Developer", "required_skills": ["react", "node.js", "mongodb", "express", "javascript"]},
    {"title": "Data Scientist", "required_skills": ["python", "machine learning", "tensorflow", "pytorch", "sql"]},
    {"title": "DevOps Engineer", "required_skills": ["aws", "docker", "kubernetes", "linux", "python"]}
]

@router.post("/recommend-jobs", response_model=JobRecommendationResponse)
async def recommend_jobs(request: JobRecommendationRequest):
    """
    Takes user skills and recommends suitable job titles based on overlap.
    """
    try:
        user_skills_set = set([s.lower() for s in request.skills])
        recommendations = []
        all_required_skills = set()
        
        for job in JOBS_DB:
            job_skills = set(job["required_skills"])
            all_required_skills.update(job_skills)
            
            match_score = len(user_skills_set.intersection(job_skills)) / len(job_skills) if job_skills else 0
            
            if match_score > 0.2: # At least 20% match
                recommendations.append({
                    "title": job["title"],
                    "matchPercentage": int(match_score * 100),
                    "matchedSkills": list(user_skills_set.intersection(job_skills)),
                    "missingSkills": list(job_skills.difference(user_skills_set))
                })
        
        # Sort by match percentage
        recommendations.sort(key=lambda x: x["matchPercentage"], reverse=True)
        
        # Calculate overall skill gaps across recommended jobs
        common_missing_skills = list(all_required_skills.difference(user_skills_set))
        # Just return top 5 gaps
        top_gaps = common_missing_skills[:5]

        return {
            "recommendations": recommendations[:3], # Top 3 jobs
            "skill_gaps": top_gaps
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
