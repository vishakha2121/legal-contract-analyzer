from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import Contract

router = APIRouter()

@router.get("/history")
def get_history(db: Session = Depends(get_db)):
    contracts = db.query(Contract).order_by(Contract.uploaded_at.desc()).all()
    return [
        {
            "id": c.id,
            "filename": c.filename,
            "uploaded_at": c.uploaded_at.isoformat(),
            "status": c.status
        }
        for c in contracts
    ]