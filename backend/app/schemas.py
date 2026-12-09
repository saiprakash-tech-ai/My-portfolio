"""Pydantic v2 request and response schemas."""

from typing import List, Literal, Optional
from pydantic import BaseModel, EmailStr, Field


class HealthResponse(BaseModel):
    status: str
    service: str
    gemini_configured: bool


class ContactRequest(BaseModel):
    full_name: str = Field(..., min_length=2, max_length=120)
    email: EmailStr
    subject: str = Field(..., min_length=3, max_length=180)
    message: str = Field(..., min_length=12, max_length=4000)
    website: Optional[str] = Field(default="", max_length=200)


class ContactResponse(BaseModel):
    ok: bool
    message: str
    submission_id: Optional[int] = None


class ChatHistoryTurn(BaseModel):
    role: Literal["user", "assistant"]
    content: str = Field(..., min_length=1, max_length=1500)


class ChatRequest(BaseModel):
    message: str = Field(..., min_length=1, max_length=600)
    history: List[ChatHistoryTurn] = Field(default_factory=list, max_length=10)
