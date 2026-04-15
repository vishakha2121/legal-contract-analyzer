import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from backend.app.database import SessionLocal
from backend.app.models import Contract, Clause
from datetime import datetime

def populate():
    db = SessionLocal()
    
    # Sample contract
    sample_text = "This is a sample NDA. Indemnification: Party A indemnifies Party B. Termination: 30 days notice."
    contract = Contract(
        filename="sample_nda.pdf",
        original_text=sample_text,
        uploaded_at=datetime.now(),
        file_path="./uploads/sample_nda.pdf",
        status="analyzed"
    )
    db.add(contract)
    db.commit()
    
    # Sample clauses
    clauses = [
        Clause(contract_id=contract.id, clause_name="Indemnification", clause_text="Party A indemnifies Party B", risk_level="low", risk_reason="Standard"),
        Clause(contract_id=contract.id, clause_name="Termination", clause_text="30 days notice", risk_level="medium", risk_reason="Reasonable")
    ]
    for clause in clauses:
        db.add(clause)
    db.commit()
    
    print("Sample data inserted.")
    db.close()

if __name__ == "__main__":
    populate()