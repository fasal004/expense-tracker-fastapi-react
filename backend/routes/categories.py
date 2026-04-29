from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

import models
import database
import schemas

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


@router.post("/categories")
def create_category(category: schemas.CategoryCreate, db: Session = Depends(get_db)):
    new_cat = models.Category(name=category.name)
    db.add(new_cat)
    db.commit()
    db.refresh(new_cat)
    return new_cat