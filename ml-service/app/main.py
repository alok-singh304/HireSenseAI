from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="HireSense AI ML Service", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

from app.api import resume, interview, jobs

app.include_router(resume.router, prefix="/api", tags=["Resume Analysis"])
app.include_router(interview.router, prefix="/api", tags=["Interview Analysis"])
app.include_router(jobs.router, prefix="/api", tags=["Job Recommendations"])

@app.get("/")
def read_root():
    return {"message": "Welcome to HireSense AI ML Service API"}

@app.get("/health")
def health_check():
    return {"status": "healthy"}
