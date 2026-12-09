"""FastAPI application entry point for Ch. Sai Prakash's portfolio backend."""

from contextlib import asynccontextmanager
import json
import time
from fastapi import Depends, FastAPI, HTTPException, Request, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse, StreamingResponse
from sqlalchemy.orm import Session

from .config import get_settings
from .database import get_db, init_db
from .models import ContactSubmission
from .portfolio_kb import PORTFOLIO_DATA
from .schemas import ChatRequest, ContactRequest, ContactResponse, HealthResponse
from .security import (
    SlidingWindowRateLimiter,
    configure_logging,
    get_client_ip,
    is_prompt_injection,
)
from .services.gemini_assistant import stream_gemini_response

settings = get_settings()
logger = configure_logging()

chat_limiter = SlidingWindowRateLimiter(
    max_requests=settings.chat_rate_limit_per_minute,
    window_seconds=60,
)
contact_limiter = SlidingWindowRateLimiter(
    max_requests=settings.contact_rate_limit_per_minute,
    window_seconds=60,
)


@asynccontextmanager
async def lifespan(_app: FastAPI):
    init_db()
    logger.info("FastAPI portfolio backend initialized")
    yield


app = FastAPI(
    title=settings.app_name,
    version="1.0.0",
    description=(
        "Public portfolio API and Gemini-powered Ask Sai Prakash AI assistant backend for "
        "Ch. Sai Prakash. No private administrative endpoints are exposed."
    ),
    lifespan=lifespan,
)

# Restricted CORS allowlist (never wildcard with credentials)
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origin_list,
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type", "Accept"],
)


@app.middleware("http")
async def structured_request_logging(request: Request, call_next):
    start = time.perf_counter()
    response = await call_next(request)
    duration_ms = round((time.perf_counter() - start) * 1000, 2)
    logger.info(
        f"{request.method} {request.url.path} status={response.status_code} duration_ms={duration_ms}"
    )
    return response


@app.exception_handler(Exception)
async def global_exception_handler(_request: Request, exc: Exception):
    logger.error(f"Unhandled exception: {type(exc).__name__}")
    return JSONResponse(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        content={"detail": "An unexpected server error occurred. Please try again later."},
    )


@app.get("/api/health", response_model=HealthResponse, tags=["System"])
def get_health() -> HealthResponse:
    return HealthResponse(
        status="ok",
        service=settings.app_name,
        gemini_configured=bool(settings.gemini_api_key),
    )


@app.get("/api/profile", tags=["Portfolio"])
def get_profile():
    return PORTFOLIO_DATA["profile"]


@app.get("/api/projects", tags=["Portfolio"])
def get_projects():
    return {"items": PORTFOLIO_DATA["projects"]}


@app.get("/api/projects/{project_id}", tags=["Portfolio"])
def get_project_by_id(project_id: str):
    for project in PORTFOLIO_DATA["projects"]:
        if project["id"] == project_id:
            return project
    raise HTTPException(
        status_code=status.HTTP_404_NOT_FOUND,
        detail=f"Project '{project_id}' was not found.",
    )


@app.get("/api/skills", tags=["Portfolio"])
def get_skills():
    return {"categories": PORTFOLIO_DATA["skills"]}


@app.get("/api/experience", tags=["Portfolio"])
def get_experience():
    return {"items": PORTFOLIO_DATA["experience"]}


@app.get("/api/research", tags=["Portfolio"])
def get_research():
    return PORTFOLIO_DATA["research"]


@app.get("/api/certifications", tags=["Portfolio"])
def get_certifications():
    return {"items": PORTFOLIO_DATA["certifications"]}


@app.get("/api/freelancing", tags=["Portfolio"])
def get_freelancing():
    return PORTFOLIO_DATA["freelancing"]


@app.post("/api/contact", response_model=ContactResponse, status_code=status.HTTP_201_CREATED, tags=["Contact"])
def submit_contact(
    payload: ContactRequest,
    request: Request,
    db: Session = Depends(get_db),
) -> ContactResponse:
    contact_limiter.check(get_client_ip(request))

    # Honeypot spam protection: accept silently without storing spam
    if payload.website and payload.website.strip():
        return ContactResponse(ok=True, message="Thank you for reaching out.")

    record = ContactSubmission(
        full_name=payload.full_name.strip(),
        email=str(payload.email).strip().lower(),
        subject=payload.subject.strip(),
        message=payload.message.strip(),
    )
    db.add(record)
    db.commit()
    db.refresh(record)

    return ContactResponse(
        ok=True,
        message="Your message has been received and recorded securely.",
        submission_id=record.id,
    )


@app.post("/api/chat", tags=["Assistant"])
def chat_with_assistant(payload: ChatRequest, request: Request):
    chat_limiter.check(get_client_ip(request))

    if is_prompt_injection(payload.message):
        def _refusal():
            refusal = (
                "I am Ask Sai Prakash AI, an automated portfolio assistant. I can only answer "
                "questions grounded in Ch. Sai Prakash's verified portfolio information."
            )
            yield f"data: {json.dumps({'delta': refusal})}\n\n"
            yield "data: [DONE]\n\n"

        return StreamingResponse(_refusal(), media_type="text/event-stream")

    return StreamingResponse(
        stream_gemini_response(settings=settings, message=payload.message, history=payload.history),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "X-Accel-Buffering": "no",
        },
    )
