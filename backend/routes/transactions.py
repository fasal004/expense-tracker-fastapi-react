from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

import models
import database
from schemas import TransactionCreate

router = APIRouter()


# Dependency to get DB session
def get_db():
    db = database.SessionLocal()
    try:
        yield db
    finally:
        db.close()


# Create transaction
@router.post("/transactions")
def create_transaction(transaction: TransactionCreate, db: Session = Depends(get_db)):
    new_tx = models.Transaction(**transaction.dict())
    db.add(new_tx)
    db.commit()
    db.refresh(new_tx)
    return new_tx


# Get all transactions
@router.get("/transactions")
def get_transactions(db: Session = Depends(get_db)):
    transactions = db.query(models.Transaction).all()
    return transactions

@router.delete("/transactions/{id}")
def delete_transaction(id: int, db: Session = Depends(get_db)):
    tx = db.query(models.Transaction).filter(models.Transaction.id == id).first()

    if tx:
        db.delete(tx)
        db.commit()
        return {"message": "Deleted successfully"}

    return {"error": "Transaction not found"}