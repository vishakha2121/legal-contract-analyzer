from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import Contract, Clause
from app.services.clause_extractor import extract_clauses_from_text
from app.services.risk_analyzer import analyze_risk_of_clauses
from typing import List

router = APIRouter()

@router.get("/analyze/{file_id}")
def analyze_contract(file_id: int, db: Session = Depends(get_db)):
    contract = db.query(Contract).filter(Contract.id == file_id).first()
    if not contract:
        raise HTTPException(404, "Contract not found")
    
    # Extract clauses using Gemini
    clauses_raw = extract_clauses_from_text(contract.original_text)
    
    # Risk analysis on each clause
    clauses_with_risk = analyze_risk_of_clauses(clauses_raw)
    
    # Delete old clauses for this contract (if any)
    db.query(Clause).filter(Clause.contract_id == file_id).delete()
    
    # Save new clauses to DB
    for item in clauses_with_risk:
        clause = Clause(
            contract_id=file_id,
            clause_name=item["clause_name"],
            clause_text=item["clause_text"],
            risk_level=item["risk_level"],
            risk_reason=item.get("risk_reason", "")
        )
        db.add(clause)
    
    contract.status = "analyzed"
    db.commit()
    
    return {
        "file_id": file_id,
        "clauses": clauses_with_risk,
        "total_clauses": len(clauses_with_risk)
    }