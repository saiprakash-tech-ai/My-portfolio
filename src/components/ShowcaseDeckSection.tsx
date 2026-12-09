import { useMemo } from 'react';
import { ProjectDeck, type Project } from '@/components/ui/scroll-stacking-cards';
import { PORTFOLIO_CONFIG } from '../config/portfolioData';

interface ShowcaseDeckSectionProps {
  theme: 'dark' | 'light';
  onInquire: (subject: string) => void;
}

const FREELANCE_DECK_ARTWORK = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#09090B"/>
      <stop offset="55%" stop-color="#121216"/>
      <stop offset="100%" stop-color="#18181D"/>
    </linearGradient>
    <pattern id="grid" width="56" height="56" patternUnits="userSpaceOnUse">
      <path d="M 56 0 L 0 0 0 56" fill="none" stroke="rgba(255,255,255,0.055)" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="1280" height="720" fill="url(#bg)"/>
  <rect width="1280" height="720" fill="url(#grid)"/>
  <circle cx="960" cy="210" r="240" fill="#7a60f9" fill-opacity="0.14"/>
  <circle cx="310" cy="540" r="190" fill="#80b3ad" fill-opacity="0.1"/>
  <circle cx="720" cy="580" r="150" fill="#f48c68" fill-opacity="0.09"/>
  <rect x="84" y="88" width="1112" height="544" rx="26" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="1.5"/>
  <text x="140" y="182" fill="#f48c68" font-family="ui-monospace, SFMono-Regular, monospace" font-size="18" letter-spacing="3">BESPOKE SOFTWARE DELIVERY</text>
  <text x="140" y="274" fill="#FAFAFA" font-family="ui-sans-serif, system-ui, sans-serif" font-size="62" font-weight="700" letter-spacing="-1.6">Custom Freelance Builds</text>
  <text x="140" y="332" fill="#A1A1AA" font-family="ui-sans-serif, system-ui, sans-serif" font-size="24">Java &amp; FastAPI Backends · Grounded AI/RAG · Modern React Interfaces</text>
  <g fill="rgba(20,20,24,0.9)" stroke-width="1.4">
    <rect x="140" y="408" width="290" height="136" rx="16" stroke="#3c9bf2"/>
    <rect x="466" y="408" width="290" height="136" rx="16" stroke="#80b3ad"/>
    <rect x="792" y="408" width="290" height="136" rx="16" stroke="#7a60f9"/>
  </g>
  <text x="168" y="454" fill="#3c9bf2" font-family="ui-monospace, monospace" font-size="15">01 · BACKEND APIS</text>
  <text x="168" y="492" fill="#FAFAFA" font-family="ui-sans-serif, sans-serif" font-size="21" font-weight="600">Java &amp; FastAPI</text>
  <text x="168" y="520" fill="#A1A1AA" font-family="ui-sans-serif, sans-serif" font-size="15">REST Services · SQL</text>
  <text x="494" y="454" fill="#80b3ad" font-family="ui-monospace, monospace" font-size="15">02 · APPLIED AI</text>
  <text x="494" y="492" fill="#FAFAFA" font-family="ui-sans-serif, sans-serif" font-size="21" font-weight="600">RAG &amp; ML Pipelines</text>
  <text x="494" y="520" fill="#A1A1AA" font-family="ui-sans-serif, sans-serif" font-size="15">Grounded LLM Flows</text>
  <text x="820" y="454" fill="#9480FF" font-family="ui-monospace, monospace" font-size="15">03 · WEB CRAFT</text>
  <text x="820" y="492" fill="#FAFAFA" font-family="ui-sans-serif, sans-serif" font-size="21" font-weight="600">React &amp; TypeScript</text>
  <text x="820" y="520" fill="#A1A1AA" font-family="ui-sans-serif, sans-serif" font-size="15">Responsive Design</text>
</svg>`)}`;

export function ShowcaseDeckSection({ theme, onInquire }: ShowcaseDeckSectionProps) {
  const deckProjects: Project[] = useMemo(() => {
    const rag = PORTFOLIO_CONFIG.projects.find((p) => p.id === 'clinical-guidelines-rag');
    const traffic = PORTFOLIO_CONFIG.projects.find((p) => p.id === 'encrypted-network-traffic');
    const brain = PORTFOLIO_CONFIG.projects.find((p) => p.id === 'brain-tumor-adversarial-robustness');

    return [
      {
        name: 'Clinical Guidelines RAG',
        summary:
          rag?.shortDescription ??
          'A retrieval-augmented question-answering system grounded strictly in indexed clinical guideline documents.',
        url: '#projects',
        display: 'Inspect Case Study',
        image: '/src/assets/images/project_clinical_rag_1796605857523.jpg',
        accent: '#80b3ad',
        tag: '01 · Applied AI & Backend',
      },
      {
        name: 'Encrypted Traffic ML',
        summary:
          traffic?.shortDescription ??
          'Machine learning classification of encrypted network flows using statistical flow metadata.',
        url: '#projects',
        display: 'Inspect Case Study',
        image: '/src/assets/images/project_network_traffic_1796605858688.jpg',
        accent: '#f48c68',
        tag: '02 · Machine Learning',
      },
      {
        name: 'Hybrid CNN-Transformer MRI',
        summary:
          brain?.shortDescription ??
          'Ongoing M.Tech thesis evaluating adversarial robustness of Hybrid CNN-Transformer models on MRI scans.',
        url: '#experience',
        display: 'View Research Track',
        image: '/src/assets/images/research_brain_mri_hybrid_1796605858812.jpg',
        accent: '#3c9bf2',
        tag: '03 · M.Tech Research',
      },
      {
        name: 'Custom Freelance Builds',
        summary: PORTFOLIO_CONFIG.freelancing.subtitle,
        url: '#contact',
        display: 'Start a Project',
        image: FREELANCE_DECK_ARTWORK,
        accent: '#7a60f9',
        tag: '04 · Freelance Availability',
      },
    ];
  }, []);

  const ground = theme === 'dark' ? '#09090B' : '#FAFAFA';

  const handleSelectProject = (project: Project) => {
    if (project.url === '#contact') {
      onInquire('Custom Freelance Software Project Inquiry');
      return;
    }
    if (project.url.startsWith('#')) {
      const target = document.getElementById(project.url.slice(1));
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="relative border-t border-hairline bg-canvas">
      <div className="mx-auto max-w-6xl px-5 pt-20 pb-4 sm:px-8 sm:pt-28">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-wider text-work-coral">Featured Reel</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.08] tracking-tight text-ink">
              Interactive Project Deck
            </h2>
          </div>
          <p className="max-w-sm text-sm text-muted">
            Scroll through the stacked showcase deck—each card rises into focus as you explore the
            core pillars of my engineering work.
          </p>
        </div>
      </div>

      <ProjectDeck
        projects={deckProjects}
        ground={ground}
        onSelectProject={handleSelectProject}
      />
    </div>
  );
}
