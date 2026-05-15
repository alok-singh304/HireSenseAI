# HireSense AI - Architecture & Implementation Plan

Welcome to the development of **HireSense AI**, an AI-powered interview preparation and resume evaluation platform. We will follow a structured, phase-by-phase approach to ensure a production-ready, scalable, and beautifully designed application.

## 🏗 System Architecture

HireSense AI uses a modern, decoupled microservices-like architecture:

1. **Frontend (Client)**: React.js + Vite, Tailwind CSS, Framer Motion. Handles the modern, glassmorphic UI, web-cam capture, microphone recording, and interactive dashboards.
2. **Backend (Server)**: Node.js + Express.js. Acts as the core API gateway. Handles user authentication (JWT), MongoDB data persistence, session management, and orchestrates calls to the ML service.
3. **ML Service (AI Engine)**: Python + FastAPI. Dedicated microservice for compute-heavy ML tasks. Handles Resume ATS scoring (NLP), Sentiment/Emotion analysis, and real-time webcam/microphone stream processing (OpenCV, MediaPipe, Whisper AI).
4. **Database**: MongoDB. Stores user profiles, resume metadata, interview results, analytics, and generated reports.

## 📁 Monorepo Folder Structure

The project uses a monorepo structure for easy development and deployment:

```text
HireSenseAI/
├── client/                 # React.js Frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components (Buttons, Cards, Modals)
│   │   ├── pages/          # Full page views (Dashboard, Interview, ATS Analyzer)
│   │   ├── hooks/          # Custom React hooks (e.g., useAuth, useWebcam)
│   │   ├── context/        # Global state (AuthContext)
│   │   ├── services/       # Axios API clients
│   │   └── assets/         # Images, global CSS
│   ├── package.json
│   └── tailwind.config.js
├── server/                 # Node.js + Express Backend
│   ├── src/
│   │   ├── controllers/    # API endpoint logic
│   │   ├── models/         # Mongoose schemas
│   │   ├── routes/         # Express routers
│   │   ├── middlewares/    # Auth, Error handling, Multer (file upload)
│   │   └── utils/          # Helper functions
│   ├── .env
│   └── package.json
├── ml-service/             # Python FastAPI Machine Learning Engine
│   ├── app/
│   │   ├── main.py         # FastAPI entry point
│   │   ├── api/            # ML service endpoints
│   │   ├── core/           # Model loading & config
│   │   ├── models/         # Trained PyTorch/Scikit-learn models & weights
│   │   └── services/       # OpenCV, MediaPipe, NLP processing logic
│   ├── requirements.txt
│   └── Dockerfile
├── docs/                   # Documentation
│   └── architecture.md
├── docker-compose.yml      # Orchestrates all services for local/production
└── README.md
```

## 🛤 Phase-by-Phase Execution Plan

*   **Phase 1: Architecture & Setup (Current)**: Define monorepo, establish folder structures, and set up the foundation.
*   **Phase 2: Backend Development**: Set up Node.js server, MongoDB connection, JWT Authentication, and foundational API routes.
*   **Phase 3: Machine Learning Engine**: Initialize FastAPI, build the Resume ATS Analysis pipeline (NLP), and the mock interview analysis engine (OpenCV/MediaPipe).
*   **Phase 4: Frontend Development**: Initialize Vite React app, configure Tailwind/Framer Motion, build Authentication UI, and build the Admin & Student Dashboards.
*   **Phase 5: Frontend & Backend Integration**: Connect the React frontend to the Node.js backend. Implement resume uploads and view parsed results.
*   **Phase 6: Real-Time Interview System**: Implement webcam/mic recording in React, stream to ML Service, and display real-time/post-interview feedback.
*   **Phase 7: Polish & Deployment**: Finalize UI animations (glassmorphism, Recharts analytics), Dockerize the entire application, and write final documentation.
