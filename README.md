# Ch. Sai Prakash — Interactive Personal Portfolio

Personal portfolio for **Ch. Sai Prakash** (System Engineer | Java Backend Engineer at Tata Consultancy Services; Custom Freelance Developer; M.Tech in Computer Science & Engineering — Pursuing).

## Architecture Overview

- **Frontend (Root `/src`)**: React 19, TypeScript, Vite, Tailwind CSS v4, shadcn/ui components (`Button`, `Portfolio9`, `CreativeSolutionsPortfolio9`, `SliderRevolutionCarousel`), Motion for React, GSAP + ScrollTrigger, Three.js procedural 3D neural sphere, Lenis smooth scrolling, and Lucide icons.
- **Custom Freelancing Section**: Dedicated service cards, 4-step engagement workflow, and one-click subject pre-fill into the Contact form.
- **Backend (`/backend`)**: Modular Python FastAPI application with Pydantic v2 validation, SQLAlchemy 2.0 (PostgreSQL / SQLite), sliding-window rate limiting, prompt-injection safeguards, and streaming SSE Gemini API integration (`google-genai` SDK) for **Ask Sai Prakash AI**.
- **Preview Transparency**: When `VITE_API_BASE_URL` is unset or the Python FastAPI backend is not running (such as inside Node.js-only preview sandboxes), the Contact section and Ask Sai Prakash AI clearly display **Frontend Preview Mode** rather than simulating a production backend.

## Editing Personal Content

All personal information, custom freelancing offerings, links, portrait path, resume PDF path, projects, research milestones, education details, and certifications are centralized in:

- Frontend: `src/config/portfolioData.ts`
- Backend knowledge base: `backend/app/portfolio_kb.py`

To enable direct static PDF resume downloads, place your resume at `public/resume/Ch_Sai_Prakash_Resume.pdf` and set `profile.links.resumePdfUrl` in `src/config/portfolioData.ts`.

## Running Locally

### 1. Frontend (Node.js)

```bash
npm install
npm run dev
```

Runs at `http://localhost:3000`.

### 2. Python FastAPI Backend

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
# Populate GEMINI_API_KEY and DATABASE_URL in backend/.env
uvicorn app.main:app --reload --port 8000
```

Then set `VITE_API_BASE_URL=http://localhost:8000` in your frontend environment to connect the frontend to the live Python API. Interactive OpenAPI documentation is available at `http://localhost:8000/docs`.

## Testing & Verification

```bash
# Frontend TypeScript check
npm run lint

# Frontend configuration integrity tests
npx tsx --test tests/portfolioConfig.test.ts

# Frontend production build
npm run build

# Python FastAPI test suite
cd backend && pytest -v
```

## Docker Deployment

```bash
# Frontend container
docker build -f Dockerfile.frontend -t sai-prakash-portfolio-web .

# Backend container
docker build -f backend/Dockerfile -t sai-prakash-portfolio-api ./backend
```
