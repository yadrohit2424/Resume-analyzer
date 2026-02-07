# Resume Analyzer

AI-powered resume analysis with ATS scoring, grammar checks, skill gaps, and improvement suggestions.

## Setup

1. **Install dependencies**
   ```bash
   cd backend && npm install
   cd ../frontend && npm install
   ```

2. **Configure API key**
   - Copy `backend/.env.example` to `backend/.env` (or edit existing `.env`)
   - Add your Gemini API key: https://makersuite.google.com/app/apikey

3. **Run locally**
   ```bash
   # Terminal 1 - Backend
   cd backend && npm run dev

   # Terminal 2 - Frontend
   cd frontend && npm run dev
   ```

4. Open http://localhost:3000

## Features

- Upload PDF or DOCX resumes
- ATS compatibility score (0-100)
- Grammar and readability issues with suggestions
- Skill gap analysis for target job role
- Missing keywords with importance
- AI-generated improved summary
- Role-based suggestions
