# AI-Powered Legal Contract Analyzer

Complete web app to upload legal contracts, extract clauses, detect risks, suggest improvements, and compare two contracts.

## Tech Stack
- Backend: FastAPI (Python), Gemini API, SQLite, OCR
- Frontend: React, Tailwind CSS, Axios
- Deployment: Docker (optional)

## Prerequisites
- Python 3.10+
- Node.js 18+
- Google Gemini API key (free from https://aistudio.google.com)

## Setup Instructions

### Backend
1. `cd backend`
2. `python -m venv venv`
3. `source venv/bin/activate` (or `venv\Scripts\activate` on Windows)
4. `pip install -r requirements.txt`
5. Copy `.env` file and add your `GOOGLE_API_KEY`
6. Run `python scripts/init_db.py` to create database
7. Run `uvicorn app.main:app --reload`

### Frontend
1. `cd frontend`
2. `npm install`
3. `npm start`

### Using Docker (optional)
- `docker-compose up --build`
- Access frontend at `http://localhost:3000`, backend at `http://localhost:8000`

## Project Structure
See the folder tree above. All code is provided.

## Features Demonstrated
- Upload PDF/DOCX (supports scanned PDFs via OCR)
- Clause extraction using Gemini API
- Risk classification (low/medium/high) with reasons
- AI-generated improved wording suggestions
- Side-by-side contract comparison with diff highlighting
- History of uploaded contracts

## Sample Data
- `data/sample_nda.pdf` – dummy NDA
- `data/sample_service_agreement.pdf` – dummy service agreement
- `data/annotated_clauses.json` – example annotations

## Notes
- This is a **practice project**, not production-grade.
- All processing is done via Gemini API – no local GPU needed.
- OCR uses Tesseract; install Tesseract separately if running locally (see below).

## Extra: Install Tesseract OCR (for scanned PDFs)
- **Windows**: Download from GitHub UB-Mannheim/tesseract
- **Mac**: `brew install tesseract`
- **Linux**: `sudo apt install tesseract-ocr`

## License
MIT (for learning purposes only)