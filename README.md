# 📄 Resume Analyzer (AI-Powered ATS Optimization Tool)

A full-stack web application that analyzes resumes against job descriptions and generates an **ATS (Applicant Tracking System) score**, skill gap analysis, and actionable improvement suggestions.

This project helps users optimize their resumes to match job descriptions and improve their chances of getting shortlisted in real-world ATS systems used by companies.

---

## 🌐 Live Demo

- 🔗 Frontend: https://resume-analyzer-ecru-rho.vercel.app/
- 🔗 Backend API: https://resume-analyzer-7rho.onrender.com

---

## ✨ Features

- 📤 Upload resume in PDF format
- 🧠 Automatic resume text extraction
- 📊 ATS Score generation (0–100)
- 🔍 Keyword & skill matching with job description
- ❌ Missing skills detection
- 💡 Smart resume improvement suggestions
- 📄 Downloadable PDF analysis report
- ⚡ Fast and scalable REST API backend

---

## 🧱 Tech Stack

### 🎨 Frontend
- React.js (Vite)
- Axios
- Tailwind CSS

### ⚙️ Backend
- Node.js
- Express.js
- Multer (file uploads)
- pdf-parse (PDF text extraction)
- dotenv (environment variables)
- CORS (cross-origin requests handling)

---

## 🏗️ System Architecture

User → Frontend (React on Vercel) → Backend API (Node.js on Render) → Resume Upload (PDF) → Text Extraction → ATS Analysis Engine → Response (Score + Insights) → UI Display

---

## ⚙️ How It Works

1. User uploads a resume (PDF)
2. Backend extracts text from the resume file
3. Job description is sent from frontend
4. System compares resume with job description:
   - Skills
   - Keywords
   - Experience signals
5. Backend generates:
   - ATS Score (0–100)
   - Matched skills
   - Missing skills
   - Suggestions for improvement
6. Frontend displays results in a structured UI

---

## 📡 API Documentation

### Base URL
https://resume-analyzer-7rho.onrender.com

---

### Health Check

GET /

Returns backend status (server running confirmation)

---

### Analyze Resume

POST /analyze

Form Data:
- resume → PDF file (required)
- jobDescription → string (required)

Response Example:
```json
{
  "atsScore": 82,
  "matchedSkills": ["JavaScript", "Node.js", "React"],
  "missingSkills": ["Docker", "AWS"],
  "suggestions": [
    "Add more project descriptions",
    "Include more keywords from job description"
  ]
}
🚧 Challenges Faced

📄 Handling different resume formats that caused inconsistent PDF text extraction
✔ Improved parsing logic and cleaned extracted text for better accuracy

🌐 CORS issues between frontend (Vercel) and backend (Render)
✔ Fixed by properly configuring allowed origins in Express

📦 File upload handling with Multer
✔ Added validation for file type and optimized upload handling

🚀 Deployment issues with environment variables and API URLs
✔ Solved by separating development and production configurations

📁 Project Structure

resume-analyzer/
│
├── backend/
│ ├── server.js
│ ├── extract.js
│ ├── analyze.js
│ ├── generatePDF.js
│ ├── generateReport.js
│
├── frontend/
│ ├── src/
│ │ ├── components/
│ │ ├── pages/
│ │ └── App.jsx
│
└── README.md

🔐 Environment Variables

Create a .env file in backend:

PORT=5000
FRONTEND_URL=https://resume-analyzer-ecru-rho.vercel.app

🧪 Run Locally
Backend Setup

cd backend
npm install
node server.js

Frontend Setup

cd frontend
npm install
npm run dev

🚀 Deployment

Frontend deployed on Vercel
Backend deployed on Render

Important:

Enable CORS for frontend domain
Set environment variables properly in production
Update backend URL in frontend API calls
📌 Future Improvements
AI-powered ATS scoring using LLMs
User authentication system
Dashboard for tracking previous analyses
Support for DOCX and TXT files
Job recommendation system
Advanced analytics dashboard
👨‍💻 Author

Built as a full-stack project to demonstrate:

REST API development
File upload handling
Resume parsing
ATS scoring logic
Deployment (Vercel + Render)
