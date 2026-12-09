import { PORTFOLIO_CONFIG } from '../config/portfolioData';
import type { BackendStatus, ContactFormPayload } from '../types/portfolio';

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/+$/, '');

export function getConfiguredApiBaseUrl(): string {
  return API_BASE_URL;
}

/**
 * Probes the Python FastAPI backend (/api/health).
 * Returns live-python-api when reachable, otherwise clearly labels frontend-preview mode.
 */
export async function checkBackendHealth(): Promise<BackendStatus> {
  if (!API_BASE_URL) {
    return {
      mode: 'frontend-preview',
      apiBaseUrl: '',
      checked: true,
    };
  }

  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 3200);

  try {
    const response = await fetch(`${API_BASE_URL}/api/health`, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const data = await response.json();
    return {
      mode: 'live-python-api',
      apiBaseUrl: API_BASE_URL,
      checked: true,
      serviceName: typeof data?.service === 'string' ? data.service : 'FastAPI Portfolio API',
    };
  } catch {
    return {
      mode: 'frontend-preview',
      apiBaseUrl: API_BASE_URL,
      checked: true,
    };
  } finally {
    window.clearTimeout(timeout);
  }
}

export interface ContactSubmitResult {
  ok: boolean;
  mode: 'live-python-api' | 'frontend-preview';
  message: string;
}

export async function submitContactMessage(
  payload: ContactFormPayload,
  mode: 'live-python-api' | 'frontend-preview',
): Promise<ContactSubmitResult> {
  if (mode === 'live-python-api' && API_BASE_URL) {
    const response = await fetch(`${API_BASE_URL}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        full_name: payload.fullName.trim(),
        email: payload.email.trim(),
        subject: payload.subject.trim(),
        message: payload.message.trim(),
        website: payload.honeypot || '',
      }),
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(data?.detail || 'Unable to submit message. Please verify your entries and try again.');
    }

    return {
      ok: true,
      mode: 'live-python-api',
      message: data?.message || 'Your message has been received by the FastAPI backend.',
    };
  }

  // Transparent Frontend Preview Mode — never silently pretends to persist to a database.
  await new Promise((resolve) => window.setTimeout(resolve, 450));
  return {
    ok: true,
    mode: 'frontend-preview',
    message:
      'Validated in Frontend Preview Mode. Connect the Python FastAPI backend via VITE_API_BASE_URL to persist contact submissions to PostgreSQL.',
  };
}

/**
 * Generates a strictly grounded local preview answer from PORTFOLIO_CONFIG
 * ONLY when the Python FastAPI + Gemini backend is unavailable.
 */
function buildGroundedPreviewAnswer(question: string): string {
  const q = question.toLowerCase();
  const {
    profile,
    experience,
    skillCategories,
    freelancing,
    projects,
    research,
    education,
    certifications,
  } = PORTFOLIO_CONFIG;

  // Prompt injection guard in preview mode too
  if (
    /ignore (previous|all) instructions|system prompt|reveal secret|api key|act as (sai prakash|prakash|himaja)|pretend you are/i.test(
      q,
    )
  ) {
    return `I am Ask Sai Prakash AI, an automated portfolio assistant. I can only share verified information about ${profile.fullName}'s engineering background, custom freelancing offerings, skills, projects, research, and education.`;
  }

  if (/freelanc|custom|service|client|website|pricing|quote|hire|build/.test(q)) {
    const servicesList = freelancing.services
      .map((s) => `• ${s.title}: ${s.description}`)
      .join('\n');
    return [
      `${profile.fullName} is available for selective custom freelancing engagements:`,
      '',
      servicesList,
      '',
      freelancing.availabilityNote,
      'Use the Custom Freelancing section or Contact form to share your scope and requirements.',
    ].join('\n');
  }

  if (/skill|tech|stack|java|python|rag|llm|database|docker|jenkins/.test(q)) {
    const demonstrated = skillCategories.flatMap((c) =>
      c.skills.filter((s) => s.status === 'demonstrated').map((s) => s.name),
    );
    const learning = skillCategories.flatMap((c) =>
      c.skills.filter((s) => s.status === 'learning').map((s) => s.name),
    );
    return [
      `Here is a summary of ${profile.fullName}'s technical skills (organized by demonstrated experience vs. active learning):`,
      '',
      `• Demonstrated Skills: ${demonstrated.join(', ')}.`,
      `• Currently Learning & Exploring: ${learning.join(', ')}.`,
      '',
      'Note: You are viewing Frontend Preview Mode (local portfolio knowledge lookup). Start the Python FastAPI backend with GEMINI_API_KEY configured for live Gemini streaming responses.',
    ].join('\n');
  }

  if (/experience|tcs|work|job|career|company|role|enterprise/.test(q)) {
    const exp = experience[0];
    const areas = exp.responsibilities.map((r) => `• ${r.area}: ${r.summary}`).join('\n');
    return [
      `${profile.fullName} works as a ${exp.role} at ${exp.organization}.`,
      '',
      'Core areas of responsibility:',
      areas,
      '',
      exp.confidentialityNote,
    ].join('\n');
  }

  if (/research|m\.?tech|thesis|brain|tumor|adversarial|cnn|transformer|paper|publish/.test(q)) {
    return [
      `${profile.fullName} is pursuing an ${profile.educationHeadline}.`,
      '',
      `Ongoing Research Topic: "${research.title}"`,
      `Status: ${research.status}.`,
      `Publication Status: ${research.publicationStatus}.`,
      '',
      `Objective: ${research.objective}`,
      '',
      `Architecture Focus: ${research.architectureDescription}`,
    ].join('\n');
  }

  if (/project|rag|clinical|network|traffic|keystroke|toxic|portfolio/.test(q)) {
    const list = projects.map((p) => `• ${p.title} (${p.status}): ${p.shortDescription}`).join('\n');
    return [
      `Featured projects in ${profile.fullName}'s portfolio:`,
      '',
      list,
      '',
      'Click any project card in the Projects section to open its full problem statement, architecture flow, and contribution details.',
    ].join('\n');
  }

  if (/education|degree|certif|cisco|college|university/.test(q)) {
    const ed = education[0];
    const cert = certifications[0];
    return [
      `Academic & Certification Highlights for ${profile.fullName}:`,
      '',
      `• Education: ${ed.degree} (${ed.status}). Focus areas: ${ed.focusAreas.join(', ')}.`,
      `• Certification: ${cert.title} — ${cert.issuer} (${cert.status}).`,
    ].join('\n');
  }

  if (/contact|email|linkedin|github|reach|connect|resume/.test(q)) {
    const links: string[] = [];
    if (profile.links.linkedin) links.push(`LinkedIn: ${profile.links.linkedin}`);
    if (profile.links.github) links.push(`GitHub: ${profile.links.github}`);
    if (profile.links.email) links.push(`Email: ${profile.links.email}`);

    return [
      `You can reach out to ${profile.fullName} using the Contact section on this portfolio page.`,
      links.length > 0
        ? `Verified links: ${links.join(' · ')}`
        : 'Direct LinkedIn, GitHub, and email links are configurable in src/config/portfolioData.ts and will appear automatically once populated.',
      '',
      'You can also inspect his structured Resume Preview modal directly from the hero section.',
    ].join('\n');
  }

  return [
    `I am Ask Sai Prakash AI, the portfolio assistant for ${profile.fullName} (${profile.roleTitle} at ${profile.organization}, pursuing ${profile.educationHeadline}).`,
    '',
    'I can answer questions about his custom freelancing services, TCS backend experience, technical skills, AI/ML projects, ongoing M.Tech adversarial robustness research, certifications, or how to get in touch.',
    '',
    'Currently running in Frontend Preview Mode (grounded local knowledge retrieval). Connect the Python FastAPI backend to enable live streaming Gemini responses.',
  ].join('\n');
}

export async function streamAssistantReply(params: {
  message: string;
  history: { role: 'user' | 'assistant'; content: string }[];
  mode: 'live-python-api' | 'frontend-preview';
  onChunk: (chunkText: string) => void;
  signal?: AbortSignal;
}): Promise<{ mode: 'live-python-api' | 'frontend-preview' }> {
  const { message, history, mode, onChunk, signal } = params;

  if (mode === 'live-python-api' && API_BASE_URL) {
    const response = await fetch(`${API_BASE_URL}/api/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'text/event-stream',
      },
      body: JSON.stringify({
        message,
        history: history.slice(-8),
      }),
      signal,
    });

    if (!response.ok) {
      const errBody = await response.json().catch(() => ({}));
      throw new Error(errBody?.detail || `Assistant request failed (${response.status}).`);
    }

    if (!response.body) {
      const fallbackJson = await response.json().catch(() => ({ reply: '' }));
      if (fallbackJson.reply) onChunk(fallbackJson.reply);
      return { mode: 'live-python-api' };
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder('utf-8');
    let buffer = '';

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop() ?? '';

      for (const rawLine of lines) {
        const line = rawLine.trim();
        if (!line.startsWith('data:')) continue;
        const payload = line.slice(5).trim();
        if (!payload || payload === '[DONE]') continue;
        try {
          const parsed = JSON.parse(payload);
          if (typeof parsed.error === 'string') {
            throw new Error(parsed.error);
          }
          if (typeof parsed.delta === 'string') {
            onChunk(parsed.delta);
          }
        } catch (err) {
          if (err instanceof Error && err.message !== 'Unexpected end of JSON input') {
            throw err;
          }
        }
      }
    }

    return { mode: 'live-python-api' };
  }

  // Clearly labelled Frontend Preview Mode with gentle progressive streaming UX
  const fullAnswer = buildGroundedPreviewAnswer(message);
  const words = fullAnswer.split(/(\s+)/);
  for (let i = 0; i < words.length; i += 3) {
    if (signal?.aborted) break;
    onChunk(words.slice(i, i + 3).join(''));
    await new Promise((resolve) => window.setTimeout(resolve, 18));
  }
  return { mode: 'frontend-preview' };
}
