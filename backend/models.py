from pydantic import BaseModel, EmailStr
from typing import Optional

class UserCreate(BaseModel):
    fullName: str
    email: EmailStr
    password: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserInDB(BaseModel):
    fullName: str
    email: EmailStr
    hashed_password: str
    is_verified: bool = False
    verification_token: Optional[str] = None
