from pydantic import BaseModel

class TransactionCreate(BaseModel):
    amount: float
    type: str
    category: str
    date: str
    description: str


class CategoryCreate(BaseModel):
    name: str
