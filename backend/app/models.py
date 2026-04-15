from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey, JSON
from sqlalchemy.sql import func
from app.database import Base

class Contract(Base):
    __tablename__ = "contracts"

    id = Column(Integer, primary_key=True, index=True)
    filename = Column(String(255), nullable=False)
    original_text = Column(Text, nullable=False)
    uploaded_at = Column(DateTime(timezone=True), server_default=func.now())
    file_path = Column(String(500), nullable=True)
    status = Column(String(50), default="pending")

class Clause(Base):
    __tablename__ = "clauses"

    id = Column(Integer, primary_key=True, index=True)
    contract_id = Column(Integer, ForeignKey("contracts.id", ondelete="CASCADE"))
    clause_name = Column(String(255), nullable=False)
    clause_text = Column(Text, nullable=False)
    risk_level = Column(String(20), nullable=True)  # low, medium, high
    risk_reason = Column(Text, nullable=True)
    improved_suggestion = Column(Text, nullable=True)

class Comparison(Base):
    __tablename__ = "comparisons"

    id = Column(Integer, primary_key=True, index=True)
    contract_a_id = Column(Integer, ForeignKey("contracts.id"))
    contract_b_id = Column(Integer, ForeignKey("contracts.id"))
    comparison_result = Column(JSON, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())