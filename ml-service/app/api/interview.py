from fastapi import APIRouter, File, UploadFile, HTTPException
from pydantic import BaseModel
import random
import os

router = APIRouter()

class VideoAnalysisResponse(BaseModel):
    confidenceScore: int
    fluencyScore: int
    emotions: list[str]
    feedback: str

@router.post("/analyze-video", response_model=VideoAnalysisResponse)
async def analyze_video(video: UploadFile = File(...)):
    """
    Receives a video/webm chunk, processes it using OpenCV/MediaPipe for eye tracking
    and facial expressions, and Whisper for speech-to-text.
    """
    if not video.filename.endswith(('.webm', '.mp4')):
        raise HTTPException(status_code=400, detail="Only WEBM or MP4 files are supported")

    try:
        # In a real implementation:
        # 1. Save chunk to temp file
        # 2. Extract audio and run Whisper AI -> Text
        # 3. Analyze Text using NLP -> Fluency Score
        # 4. Open Video with OpenCV (cv2.VideoCapture)
        # 5. Extract frames and use MediaPipe FaceMesh to detect eye gaze and emotion
        # 6. Aggregate score
        
        # Here we mock the result to simulate the ML pipeline's return shape
        
        confidence = random.randint(65, 98)
        fluency = random.randint(70, 95)
        
        emotions_detected = []
        if confidence > 85:
            emotions_detected = ["happy", "confident"]
            feedback = "Excellent eye contact and clear speech. You appeared very confident."
        elif confidence > 75:
            emotions_detected = ["neutral", "engaged"]
            feedback = "Good response. Try to minimize looking away from the camera."
        else:
            emotions_detected = ["nervous", "neutral"]
            feedback = "You seemed a bit nervous. Remember to take a deep breath and maintain eye contact."

        return {
            "confidenceScore": confidence,
            "fluencyScore": fluency,
            "emotions": emotions_detected,
            "feedback": feedback
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
