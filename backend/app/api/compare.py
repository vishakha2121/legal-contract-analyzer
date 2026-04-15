from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import Contract, Clause, Comparison
from app.services.comparison_engine import compare_contracts
from pydantic import BaseModel

class CompareRequest(BaseModel):
    file_id_1: int
    file_id_2: int

router = APIRouter()

@router.post("/compare")
def compare_two_contracts(req: CompareRequest, db: Session = Depends(get_db)):
    contract1 = db.query(Contract).filter(Contract.id == req.file_id_1).first()
    contract2 = db.query(Contract).filter(Contract.id == req.file_id_2).first()
    if not contract1 or not contract2:
        raise HTTPException(404, "One or both contracts not found")
    
    clauses1 = db.query(Clause).filter(Clause.contract_id == req.file_id_1).all()
    clauses2 = db.query(Clause).filter(Clause.contract_id == req.file_id_2).all()
    
    # Convert to list of dict
    c1 = [{"name": c.clause_name, "text": c.clause_text} for c in clauses1]
    c2 = [{"name": c.clause_name, "text": c.clause_text} for c in clauses2]
    
    comparison_result = compare_contracts(c1, c2)
    
    # Save comparison to DB
    comp = Comparison(
        contract_a_id=req.file_id_1,
        contract_b_id=req.file_id_2,
        comparison_result=comparison_result
    )
    db.add(comp)
    db.commit()
    
    return comparison_result