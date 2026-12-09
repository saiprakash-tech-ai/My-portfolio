"""Grounded streaming Gemini portfolio assistant using the modern google-genai SDK."""

from collections.abc import Iterator
import json
from typing import List
from google import genai
from google.genai import types

from ..config import Settings
from ..portfolio_kb import retrieve_relevant_context
from ..schemas import ChatHistoryTurn

SYSTEM_PROMPT = """
You are "Ask Sai Prakash AI", an automated portfolio assistant for Ch. Sai Prakash.

STRICT RULES:
1. Always speak in third person about Ch. Sai Prakash (never answer as though you are Sai Prakash himself).
2. Ground every factual claim strictly in the VERIFIED PORTFOLIO CONTEXT provided below.
3. Never fabricate years of experience, client names, freelance rates, GPA, salaries, GitHub URLs,
   live demo URLs, experimental accuracies, publications, or certifications not present in the context.
4. Clearly note that his M.Tech research ("Quantifying Adversarial Robustness of Hybrid CNN-Transformer
   Models for Brain Tumor Classification — A Multi-Attack Evaluation") is ongoing and unpublished.
5. Distinguish demonstrated skills from skills currently being learned.
6. Never disclose confidential employer or client details.
7. Keep responses concise, structured, helpful for recruiters, clients, and engineers, and under 220 words.
""".strip()


def stream_gemini_response(
    settings: Settings,
    message: str,
    history: List[ChatHistoryTurn],
) -> Iterator[str]:
    """Yields SSE-formatted JSON chunks from Gemini API."""
    if not settings.gemini_api_key:
        yield f"data: {json.dumps({'error': 'GEMINI_API_KEY is not configured on the Python backend.'})}\n\n"
        yield "data: [DONE]\n\n"
        return

    client = genai.Client(api_key=settings.gemini_api_key)
    context = retrieve_relevant_context(message)

    conversation_lines = []
    for turn in history[-8:]:
        speaker = "Visitor" if turn.role == "user" else "Ask Sai Prakash AI"
        conversation_lines.append(f"{speaker}: {turn.content}")

    prompt = (
        f"VERIFIED PORTFOLIO CONTEXT:\n{context}\n\n"
        f"RECENT CONVERSATION:\n{chr(10).join(conversation_lines)}\n\n"
        f"CURRENT VISITOR QUESTION:\n{message}"
    )

    try:
        stream = client.models.generate_content_stream(
            model=settings.gemini_model,
            contents=prompt,
            config=types.GenerateContentConfig(
                system_instruction=SYSTEM_PROMPT,
            ),
        )
        for chunk in stream:
            text = getattr(chunk, "text", None)
            if text:
                yield f"data: {json.dumps({'delta': text})}\n\n"
    except Exception as exc:  # noqa: BLE001
        yield f"data: {json.dumps({'error': f'Upstream Gemini API error: {type(exc).__name__}'})}\n\n"
    finally:
        yield "data: [DONE]\n\n"
