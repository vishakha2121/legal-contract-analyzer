# Legal Contract Analyzer Backend

## Setup
1. Create virtual env: `python -m venv venv`
2. Activate: `venv\Scripts\activate` (Windows) or `source venv/bin/activate` (Mac/Linux)
3. Install: `pip install -r requirements.txt`
4. Copy `.env` and add your Gemini API key
5. Run: `uvicorn app.main:app --reload`

## API Endpoints
- POST `/api/upload` – upload contract
- GET `/api/analyze/{file_id}` – extract & analyze clauses
- GET `/api/suggest/{file_id}/{clause_index}` – get improved wording
- POST `/api/compare` – compare two contracts
- GET `/api/history` – list all contracts