# Medical Report Simplifier app

A GenAI-based medical report simplifier application.

## Features
- **Upload Analysis**: Drag & drop PDF/Images.
- **Simplified Results**: Side-by-side comparison of original report and simplified explanation.
- **Multi-language**: Support for English, Tamil, and Hindi.
- **Accessibility**: High contrast, large fonts, screen-reader friendly.
- **Responsive Design**: Works on Mobile, Tablet, and Desktop.
- **Secure Backend**: JWT Authentication, Encrypted storage.

## Tech Stack
### Frontend
- React + Vite
- Tailwind CSS (Medical Theme)
- Framer Motion (Animations)
- Lucide React (Icons)

### Backend
- Python FastAPI
- SQLite (Async)
- JWT Authentication
- Mock OCR & AI Services (Ready for integration)

## Setup

### Frontend
1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Locally**
   ```bash
   npm run dev
   ```

### Backend
1. **Install Dependencies**
   ```bash
   cd backend
   pip install -r requirements.txt
   ```

2. **Run Server**
   ```bash
   # Windows
   run_backend.bat
   
   # Linux/Mac
   uvicorn backend.app.main:app --reload
   ```

The Backend API will run at `http://localhost:8000`.
Docs available at `http://localhost:8000/docs`.

## Project Structure
- `src/`: Frontend React Code
- `backend/`: FastAPI Backend Code
  - `app/`: Application Logic
  - `uploads/`: Secured file storage
