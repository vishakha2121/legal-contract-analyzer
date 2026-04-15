from fastapi import APIRouter, UploadFile, File, HTTPException, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import Contract
from app.services.ocr_service import extract_text_from_file
from app.utils.file_handler import save_upload_file, delete_temp_file
from app.config import ALLOWED_EXTENSIONS, MAX_FILE_SIZE
import os

router = APIRouter()

@router.post("/upload")
async def upload_contract(file: UploadFile = File(...), db: Session = Depends(get_db)):
    # Validation
    ext = os.path.splitext(file.filename)[1].lower()
    if ext not in ALLOWED_EXTENSIONS:
        raise HTTPException(400, f"Invalid file type. Allowed: {ALLOWED_EXTENSIONS}")
    
    # Save file temporarily
    file_path = await save_upload_file(file)
    
    # Extract text
    try:
        text = extract_text_from_file(file_path)
    except Exception as e:
        delete_temp_file(file_path)
        raise HTTPException(500, f"Text extraction failed: {str(e)}")
    
    # Save to DB
    contract = Contract(
        filename=file.filename,
        original_text=text,
        file_path=file_path,
        status="uploaded"
    )
    db.add(contract)
    db.commit()
    db.refresh(contract)
    
    # Don't delete file yet; analysis will need it if OCR was used? Actually text is stored, so delete temp
    delete_temp_file(file_path)
    
    return {"file_id": contract.id, "message": "Upload successful", "text_length": len(text)}