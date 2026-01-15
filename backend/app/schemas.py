from pydantic import BaseModel, EmailStr
from typing import Optional, List, Any
from datetime import datetime

# Auth Schemas
class UserCreate(BaseModel):
    email: EmailStr
    password: str
    full_name: Optional[str] = None

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None

# Report Schemas
class ReportBase(BaseModel):
    title: Optional[str] = "Untitled Report"

class ReportCreate(ReportBase):
    pass

class ReportResponse(ReportBase):
    id: int
    file_path: str
    status: str
    simplified_text: Optional[str] = None
    original_text: Optional[str] = None
    anomalies: Optional[str] = None
    created_at: datetime
    language: str

    class Config:
        from_attributes = True

class AskQuestion(BaseModel):
    report_id: int
    question: str
