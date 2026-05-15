# HireSense AI 🚀
An AI-powered interview preparation and resume evaluation platform designed to help students and job seekers improve their interview performance and ATS resume scores using machine learning.

## 🏗 Architecture & Project Structure
This project follows a decoupled monorepo architecture:
- **`client/`**: React.js, Vite, TailwindCSS, Framer Motion, Recharts (Frontend UI)
- **`server/`**: Node.js, Express.js, MongoDB (Backend API Gateway & Session Management)
- **`ml-service/`**: Python, FastAPI, PyPDF2, scikit-learn (Machine Learning & NLP processing)
- **`docs/`**: Architecture and system design documentation.

## ✨ Key Features
- **Authentication System**: Secure JWT-based login and registration with Role-Based Access Control (Student vs Recruiter).
- **Resume ATS Analyzer**: Drag-and-drop PDF parsing. Extracts skills, compares them semantically against job descriptions, and calculates a match score using an intelligent ML endpoint.
- **AI Mock Interview Engine**: Real-time webcam and microphone practice. Analyzes facial expressions, eye contact, and speech fluency.
- **Job Recommendation Engine**: Recommends optimal job roles based on parsed resume skills and highlights critical skill gaps for upskilling.
- **Admin Analytics Dashboard**: Provides system-wide usage statistics and interview trends using responsive Recharts graphics.

## 🛠 Tech Stack
- **Frontend**: React.js, Tailwind CSS, Framer Motion, Recharts, Axios, Lucide React
- **Backend**: Node.js, Express.js, Mongoose, JWT, Multer
- **AI/ML**: Python, FastAPI, PyPDF2, scikit-learn, Spacy, OpenCV
- **Database**: MongoDB

## 🚀 How to Run Locally

### Prerequisites
- Node.js (v18+)
- Python (3.9+)
- MongoDB (Running locally on `mongodb://localhost:27017`)

### 1. Backend (Node.js)
```bash
cd server
npm install
npm run dev
```
*Runs on http://localhost:5001*

### 2. Frontend (React)
```bash
cd client
npm install
npm run dev
```
*Runs on http://localhost:5173*

### 3. ML Service (Python/FastAPI)
```bash
cd ml-service
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```
*Runs on http://localhost:8000*

---
*Built with ❤️ for AI-driven Career Growth.*
