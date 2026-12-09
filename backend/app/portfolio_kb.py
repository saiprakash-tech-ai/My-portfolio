"""Verified portfolio knowledge base shared by REST routes and Ask Sai Prakash AI retrieval."""

from typing import Any, Dict, List

PORTFOLIO_DATA: Dict[str, Any] = {
    "profile": {
        "full_name": "Ch. Sai Prakash",
        "role_title": "System Engineer | Java Backend Engineer | Custom Freelancer",
        "organization": "Tata Consultancy Services (TCS)",
        "education_headline": "M.Tech in Computer Science and Engineering (Pursuing)",
        "tagline": "Engineering Intelligence. Building Impact.",
        "technical_interests": [
            "Artificial Intelligence",
            "Machine Learning",
            "Generative AI",
            "Agentic AI",
            "Backend Engineering",
            "Custom Freelance Software Solutions",
        ],
        "summary": (
            "System Engineer and Java Backend Engineer at Tata Consultancy Services (TCS), "
            "pursuing an M.Tech in Computer Science and Engineering, and available for selective "
            "custom freelancing builds. Focused on resilient backend architectures, modern web "
            "interfaces, applied AI/ML, Generative AI, and adversarial robustness research."
        ),
    },
    "experience": [
        {
            "id": "tcs-system-engineer",
            "role": "System Engineer — Java Backend Engineer",
            "organization": "Tata Consultancy Services (TCS)",
            "timeframe": "Current Role",
            "highlights": [
                "Java backend development",
                "Enterprise application development",
                "Oracle SQL",
                "XML integrations",
                "REST APIs",
                "Defect resolution",
                "Root cause analysis",
                "Jenkins and CI/CD",
                "Performance optimization",
            ],
            "confidentiality_note": (
                "No confidential employer or client information is disclosed."
            ),
        }
    ],
    "skills": {
        "Backend Engineering": [
            {"name": "Java", "status": "demonstrated"},
            {"name": "Python", "status": "demonstrated"},
            {"name": "Java EE", "status": "demonstrated"},
            {"name": "REST APIs", "status": "demonstrated"},
            {"name": "SQL", "status": "demonstrated"},
        ],
        "Artificial Intelligence": [
            {"name": "Machine Learning", "status": "demonstrated"},
            {"name": "Deep Learning", "status": "demonstrated"},
            {"name": "Generative AI", "status": "learning"},
            {"name": "Large Language Models", "status": "learning"},
            {"name": "RAG", "status": "learning"},
            {"name": "Agentic AI", "status": "learning"},
        ],
        "Frontend Development": [
            {"name": "HTML", "status": "demonstrated"},
            {"name": "CSS", "status": "demonstrated"},
            {"name": "JavaScript", "status": "demonstrated"},
            {"name": "React", "status": "learning"},
        ],
        "Databases": [
            {"name": "Oracle SQL", "status": "demonstrated"},
            {"name": "PostgreSQL", "status": "learning"},
            {"name": "MySQL", "status": "demonstrated"},
        ],
        "Development Tools": [
            {"name": "Git", "status": "demonstrated"},
            {"name": "GitHub", "status": "demonstrated"},
            {"name": "Jenkins", "status": "demonstrated"},
            {"name": "Docker", "status": "learning"},
            {"name": "CI/CD", "status": "demonstrated"},
        ],
    },
    "projects": [
        {
            "id": "clinical-guidelines-rag",
            "title": "Clinical Guidelines Q&A Assistant using RAG",
            "categories": ["Artificial Intelligence", "Backend Engineering"],
            "status": "Academic / Applied Project",
            "description": (
                "Retrieval-Augmented Generation Q&A assistant grounding answers in structured "
                "clinical guideline documents with source traceability."
            ),
            "tech_stack": ["Python", "RAG", "Vector Retrieval", "LLMs", "FastAPI"],
            "github_url": None,
            "live_demo_url": None,
        },
        {
            "id": "encrypted-network-traffic",
            "title": "Encrypted Network Traffic Classification",
            "categories": ["Machine Learning", "Research"],
            "status": "Completed Academic Project",
            "description": (
                "Machine learning classification of encrypted network traffic flows using "
                "non-intrusive flow timing and packet-size statistics."
            ),
            "tech_stack": ["Python", "Machine Learning", "Feature Engineering", "Scikit-learn"],
            "github_url": None,
            "live_demo_url": None,
        },
        {
            "id": "keystroke-dynamics-auth",
            "title": "Keystroke Dynamics Authentication",
            "categories": ["Machine Learning", "Backend Engineering"],
            "status": "Academic Project",
            "description": (
                "Behavioral biometric verification modeling typing cadence via dwell time and "
                "inter-key flight latency."
            ),
            "tech_stack": ["Python", "Machine Learning", "Behavioral Biometrics"],
            "github_url": None,
            "live_demo_url": None,
        },
        {
            "id": "toxic-comments-detection",
            "title": "Toxic Comments Detection",
            "categories": ["Artificial Intelligence", "Machine Learning", "Web Development"],
            "status": "Academic Project",
            "description": (
                "Natural language processing pipeline for multi-label detection of toxic "
                "user-generated text."
            ),
            "tech_stack": ["Python", "NLP", "Machine Learning", "Deep Learning"],
            "github_url": None,
            "live_demo_url": None,
        },
        {
            "id": "brain-tumor-adversarial-robustness",
            "title": "Brain Tumor Classification & Adversarial Robustness Research",
            "categories": ["Research", "Artificial Intelligence", "Machine Learning"],
            "status": "Ongoing M.Tech Research",
            "description": (
                "Ongoing M.Tech research evaluating adversarial robustness of Hybrid "
                "CNN-Transformer architectures for MRI brain tumor classification."
            ),
            "tech_stack": [
                "Python",
                "Deep Learning",
                "Hybrid CNN-Transformer",
                "Adversarial Robustness",
            ],
            "github_url": None,
            "live_demo_url": None,
        },
    ],
    "research": {
        "title": (
            "Quantifying Adversarial Robustness of Hybrid CNN-Transformer Models for "
            "Brain Tumor Classification — A Multi-Attack Evaluation"
        ),
        "program": "M.Tech in Computer Science and Engineering (Pursuing)",
        "status": "Ongoing Research — Active Experimental Phase",
        "publication_status": "Unpublished / Work in Progress (No publication claimed)",
        "objective": (
            "Quantify robustness trade-offs of Hybrid CNN-Transformer models against multiple "
            "adversarial perturbation families in MRI brain tumor classification."
        ),
        "attack_families": [
            "Single-step gradient perturbations (e.g., FGSM)",
            "Iterative projected perturbations (e.g., PGD)",
            "Optimization-based attacks (e.g., C&W / DeepFool)",
            "Cross-architecture transferability evaluation",
        ],
    },
    "certifications": [
        {
            "id": "cisco-python",
            "title": "Python Programming",
            "issuer": "Cisco Networking Academy",
            "status": "Verified Certification",
            "skills_covered": ["Python", "Data Structures", "OOP", "Problem Solving"],
        }
    ],
    "freelancing": {
        "headline": "Custom Freelancing & Tailored Software Builds",
        "availability_note": (
            "Available for selective custom freelance engagements with transparent scoping, "
            "full source-code handover, and zero conflict with employer confidentiality."
        ),
        "services": [
            {
                "id": "freelance-backend-apis",
                "title": "Custom Backend & REST API Systems",
                "technologies": ["Java", "Python", "FastAPI", "PostgreSQL", "MySQL"],
            },
            {
                "id": "freelance-ai-rag",
                "title": "Custom AI, RAG & Automation Prototypes",
                "technologies": ["Python", "RAG", "LLMs", "Gemini API", "Machine Learning"],
            },
            {
                "id": "freelance-web-apps",
                "title": "Modern Websites & Custom Web Interfaces",
                "technologies": ["React", "TypeScript", "Tailwind CSS", "HTML/CSS", "SEO"],
            },
            {
                "id": "freelance-ml-research",
                "title": "ML Prototyping & Academic Implementation Support",
                "technologies": ["Python", "Deep Learning", "Scikit-learn", "Docker"],
            },
        ],
    },
}


def retrieve_relevant_context(query: str) -> str:
    """Simple deterministic retriever selecting high-signal portfolio snippets."""
    q = query.lower()
    sections: List[str] = [
        f"PROFILE: {PORTFOLIO_DATA['profile']}",
    ]
    if any(k in q for k in ("freelanc", "custom", "service", "hire", "client", "website", "build")):
        sections.append(f"FREELANCING: {PORTFOLIO_DATA['freelancing']}")
    if any(k in q for k in ("experience", "tcs", "work", "job", "java", "oracle", "jenkins", "role")):
        sections.append(f"EXPERIENCE: {PORTFOLIO_DATA['experience']}")
    if any(k in q for k in ("skill", "tech", "stack", "python", "rag", "llm", "docker", "react")):
        sections.append(f"SKILLS: {PORTFOLIO_DATA['skills']}")
    if any(k in q for k in ("project", "clinical", "network", "keystroke", "toxic", "rag")):
        sections.append(f"PROJECTS: {PORTFOLIO_DATA['projects']}")
    if any(k in q for k in ("research", "m.tech", "mtech", "brain", "tumor", "adversarial", "cnn", "transformer")):
        sections.append(f"RESEARCH: {PORTFOLIO_DATA['research']}")
    if any(k in q for k in ("cert", "cisco", "education", "degree")):
        sections.append(f"CERTIFICATIONS: {PORTFOLIO_DATA['certifications']}")

    # Always include compact full KB if query is general
    if len(sections) == 1:
        sections.extend(
            [
                f"FREELANCING: {PORTFOLIO_DATA['freelancing']}",
                f"EXPERIENCE: {PORTFOLIO_DATA['experience']}",
                f"SKILLS: {PORTFOLIO_DATA['skills']}",
                f"PROJECTS: {PORTFOLIO_DATA['projects']}",
                f"RESEARCH: {PORTFOLIO_DATA['research']}",
                f"CERTIFICATIONS: {PORTFOLIO_DATA['certifications']}",
            ]
        )

    return "\n".join(sections)
