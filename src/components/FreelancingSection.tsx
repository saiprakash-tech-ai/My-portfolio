import React, { useMemo } from 'react';
import { ArrowUpRight, Check, ShieldCheck } from 'lucide-react';
import { DynamicFrameLayout, type Frame } from '@/components/ui/dynamic-frame-layout';
import { PORTFOLIO_CONFIG } from '../config/portfolioData';
import { MagneticButton } from './MagneticButton';

interface FreelancingSectionProps {
  onInquire: (subject: string) => void;
}

const SERVICE_ACCENTS = [
  'text-work-teal',
  'text-work-coral',
  'text-work-blue',
  'text-work-indigo',
] as const;

const WORKFLOW_ACCENTS = [
  'text-work-teal',
  'text-work-coral',
  'text-work-blue',
  'text-work-indigo',
] as const;

const FREELANCE_SHOWCASE_FRAMES: Frame[] = [
  {
    id: 1,
    video:
      'https://cdn.21st.dev/assets/mirror/c7/c72edad406566d06615b8c711782465a1974f0f3b0b439b7347edc3974a9e215.mp4',
    defaultPos: { x: 0, y: 0, w: 4, h: 4 },
    mediaSize: 1,
    isHovered: false,
    category: '01 · Full-Stack Web',
    title: 'Custom React & TypeScript Apps',
    accent: '#80b3ad',
    subject: 'Custom Freelance Inquiry: Custom Web Application',
  },
  {
    id: 2,
    video: 'https://static.cdn-luma.com/files/58ab7363888153e3/WebGL%20Exported%20(1).mp4',
    defaultPos: { x: 4, y: 0, w: 4, h: 4 },
    mediaSize: 1,
    isHovered: false,
    category: '02 · Applied AI',
    title: 'Grounded RAG & LLM Assistants',
    accent: '#f48c68',
    subject: 'Custom Freelance Inquiry: AI / RAG Assistant Prototype',
  },
  {
    id: 3,
    video:
      'https://cdn.21st.dev/assets/mirror/dc/dc9c6324746faed48effd0f84ee38fa1398ffc426baada0ee69e04b530e3c7d8.mp4',
    defaultPos: { x: 8, y: 0, w: 4, h: 4 },
    mediaSize: 1,
    isHovered: false,
    category: '03 · Enterprise Backend',
    title: 'Java & FastAPI REST Services',
    accent: '#3c9bf2',
    subject: 'Custom Freelance Inquiry: Java / FastAPI Backend Architecture',
  },
  {
    id: 4,
    video: 'https://static.cdn-luma.com/files/58ab7363888153e3/Exported%20Web%20Video.mp4',
    defaultPos: { x: 0, y: 4, w: 4, h: 4 },
    mediaSize: 1,
    isHovered: false,
    category: '04 · Product Interfaces',
    title: 'Editorial Portfolio & Brand Sites',
    accent: '#7a60f9',
    subject: 'Custom Freelance Inquiry: Editorial Website Build',
  },
  {
    id: 5,
    video:
      'https://cdn.21st.dev/assets/mirror/26/2656819e535252d98acaac11e3130e52b0bb6d7d7b0d53cac2cdc002b29cd282.mp4',
    defaultPos: { x: 4, y: 4, w: 4, h: 4 },
    mediaSize: 1,
    isHovered: false,
    category: '05 · Machine Learning',
    title: 'Predictive ML & NLP Pipelines',
    accent: '#80b3ad',
    subject: 'Custom Freelance Inquiry: ML / NLP Pipeline Integration',
  },
  {
    id: 6,
    video: 'https://static.cdn-luma.com/files/58ab7363888153e3/Animation%20Exported%20(4).mp4',
    defaultPos: { x: 8, y: 4, w: 4, h: 4 },
    mediaSize: 1,
    isHovered: false,
    category: '06 · Data Layer',
    title: 'Oracle & SQL Schema Design',
    accent: '#f48c68',
    subject: 'Custom Freelance Inquiry: Database & SQL Optimization',
  },
  {
    id: 7,
    video: 'https://static.cdn-luma.com/files/58ab7363888153e3/Illustration%20Exported%20(1).mp4',
    defaultPos: { x: 0, y: 8, w: 4, h: 4 },
    mediaSize: 1,
    isHovered: false,
    category: '07 · Automation',
    title: 'Document Indexing & Workflows',
    accent: '#3c9bf2',
    subject: 'Custom Freelance Inquiry: AI Workflow Automation',
  },
  {
    id: 8,
    video: 'https://static.cdn-luma.com/files/58ab7363888153e3/Art%20Direction%20Exported.mp4',
    defaultPos: { x: 4, y: 8, w: 4, h: 4 },
    mediaSize: 1,
    isHovered: false,
    category: '08 · UI Systems',
    title: 'Interactive Dashboards & Portals',
    accent: '#7a60f9',
    subject: 'Custom Freelance Inquiry: Interactive Dashboard UI',
  },
  {
    id: 9,
    video:
      'https://cdn.21st.dev/assets/mirror/9a/9a94d5bc6d8a6dd70732a1b4938e233bd201da7761226abab9f2e618814b9c1b.mp4',
    defaultPos: { x: 8, y: 8, w: 4, h: 4 },
    mediaSize: 1,
    isHovered: false,
    category: '09 · Delivery & CI/CD',
    title: 'Clean Handover & Deployment',
    accent: '#80b3ad',
    subject: 'Custom Freelance Inquiry: End-to-End Software Delivery',
  },
];

export function FreelancingSection({ onInquire }: FreelancingSectionProps) {
  const { freelancing } = PORTFOLIO_CONFIG;
  const frames = useMemo(() => FREELANCE_SHOWCASE_FRAMES, []);

  const handleCardMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="section-perf relative border-t border-hairline py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Editorial Split Header */}
        <div className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-wider text-work-indigo">
              03. Custom Freelancing
            </p>
            <h2
              id="services-heading"
              className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.08] tracking-tight text-ink"
            >
              {freelancing.headline}
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-muted">
              {freelancing.subtitle}
            </p>
          </div>

          <MagneticButton
            onClick={() => onInquire('Custom Freelance Project Inquiry')}
            className="btn-primary-sheen min-h-[46px] rounded-xl px-6 py-2.5 text-sm font-semibold"
          >
            <span>Discuss a Project</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </MagneticButton>
        </div>

        {/* Interactive 3x3 Expanding Freelance Craft Frame Showcase */}
        <div className="mb-14">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <p className="font-mono text-xs text-muted">
              Hover any frame to expand the reel · Click to start a tailored inquiry
            </p>
            <span className="font-mono text-xs text-work-teal tabular-nums">
              09 Craft Capabilities
            </span>
          </div>

          <div className="w-full overflow-hidden rounded-[1.5rem] border border-hairline bg-[#09090B] p-2.5 shadow-xl md:h-[clamp(420px,62svh,560px)]">
            <DynamicFrameLayout
              frames={frames}
              className="h-full w-full"
              hoverSize={6}
              gapSize={6}
              onFrameClick={(frame) =>
                onInquire(frame.subject ?? `Custom Freelance Inquiry: ${frame.title ?? 'Software Build'}`)
              }
            />
          </div>
        </div>

        {/* 2x2 Architectural Service Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {freelancing.services.map((service, index) => {
            const accent = SERVICE_ACCENTS[index % SERVICE_ACCENTS.length];
            return (
              <article
                key={service.id}
                onMouseMove={handleCardMouseMove}
                className="surface-card spotlight-surface flex flex-col justify-between rounded-2xl p-6 sm:p-8"
              >
                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-4">
                    <span className={`font-mono text-xs font-semibold tabular-nums ${accent}`}>
                      0{index + 1}. Service
                    </span>
                    <span className="font-mono text-[11px] text-muted">
                      {service.technologies.slice(0, 3).join(' · ')}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-ink">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">{service.description}</p>

                  <ul className="mt-5 space-y-2.5 border-t border-hairline pt-4">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed text-ink/90"
                      >
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${accent}`}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative z-10 mt-6 flex items-center justify-between gap-4 border-t border-hairline pt-4">
                  <p className="truncate font-mono text-[11px] text-muted">
                    {service.technologies.join(' · ')}
                  </p>
                  <button
                    type="button"
                    onClick={() => onInquire(`Custom Freelance Inquiry: ${service.title}`)}
                    className={`inline-flex shrink-0 items-center gap-1 text-xs font-semibold whitespace-nowrap transition-opacity hover:opacity-80 ${accent}`}
                  >
                    <span>Inquire</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Clean Horizontal 4-Step Delivery Process */}
        <div className="mt-14 border-t border-hairline pt-10">
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <h3 className="font-display text-xl font-semibold tracking-tight text-ink">
              How Custom Builds Work
            </h3>
            <p className="font-mono text-xs text-muted">
              Clear scope · Milestone delivery · Clean repository handover
            </p>
          </div>

          <div className="grid grid-cols-1 divide-y divide-hairline border-y border-hairline sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {freelancing.workflow.map((phase, idx) => (
              <div key={phase.step} className="py-5 sm:px-5 lg:first:pl-0 lg:last:pr-0">
                <span
                  className={`font-mono text-xs font-semibold tabular-nums ${
                    WORKFLOW_ACCENTS[idx % WORKFLOW_ACCENTS.length]
                  }`}
                >
                  {phase.step}
                </span>
                <h4 className="mt-2 font-display text-base font-semibold text-ink">
                  {phase.title}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">{phase.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-2.5 text-xs leading-relaxed text-muted">
              <ShieldCheck
                className="mt-0.5 h-4 w-4 shrink-0 text-work-teal"
                aria-hidden="true"
              />
              <p>{freelancing.availabilityNote}</p>
            </div>
            <button
              type="button"
              onClick={() => onInquire('Custom Freelance Scope & Availability')}
              className="shrink-0 font-mono text-xs font-semibold text-work-indigo whitespace-nowrap transition-opacity hover:opacity-80"
            >
              Start a conversation →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
