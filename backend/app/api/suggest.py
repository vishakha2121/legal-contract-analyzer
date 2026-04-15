from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import Clause
from app.services.suggestion_generator import generate_improved_wording

router = APIRouter()

@router.get("/suggest/{file_id}/{clause_index}")
def suggest_improvement(file_id: int, clause_index: int, db: Session = Depends(get_db)):
    # Get all clauses of the contract, order by id
    clauses = db.query(Clause).filter(Clause.contract_id == file_id).order_by(Clause.id).all()
    if clause_index >= len(clauses):
        raise HTTPException(404, "Clause index out of range")
    
    clause = clauses[clause_index]
    
    # If already generated, return it
    if clause.improved_suggestion:
        return {"improved_text": clause.improved_suggestion}
    
    # Generate via Gemini
    improved = generate_improved_wording(clause.clause_name, clause.clause_text)
    
    # Save to DB
    clause.improved_suggestion = improved
    db.commit()
    
    return {"improved_text": improved}