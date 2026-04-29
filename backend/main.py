from fastapi import FastAPI
# from sqlalchemy.orm import Session
import uvicorn

import models
import database

from routes import transactions, categories

from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000)

# Create database tables
models.Base.metadata.create_all(bind=database.engine)


# Function to insert default categories
def create_default_categories():
    db = database.SessionLocal()

    default_categories = ["Food", "Rent", "Salary", "Travel", "Shopping"]

    existing_count = db.query(models.Category).count()

    if existing_count == 0:
        for cat in default_categories:
            db.add(models.Category(name=cat))
        db.commit()

    db.close()


# Call function on startup
create_default_categories()


# Include routes
app.include_router(transactions.router)
app.include_router(categories.router)


# Test route
@app.get("/")
def read_root():
    return {"message": "Backend is working!"}