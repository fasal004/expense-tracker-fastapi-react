from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

import models
import database

router = APIRouter()

def get_db():
    db = database.SessionLocal()
    try:
        yield db
    finally:
        db.close()


# GET categories
@router.get("/categories")
def get_categories(db: Session = Depends(get_db)):
    return db.query(models.Category).all()


# POST category
@router.post("/categories")
def create_category(name: str, db: Session = Depends(get_db)):
    new_cat = models.Category(name=name)
    db.add(new_cat)
    db.commit()
    db.refresh(new_cat)
    return new_cat