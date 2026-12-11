import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Check, Frame as FrameIcon, ShieldCheck } from 'lucide-react';
import { DynamicFrameLayout, type Frame } from '@/components/ui/dynamic-frame-layout';
import { KeywordHighlight, TiltInteractiveCard } from '../animations/MotionPrimitives';
import { WorkflowTimeline } from '../animations/WorkflowTimeline';
import { PORTFOLIO_CONFIG } from '../config/portfolioData';
import { usePrefersReducedMotion } from '../hooks/usePortfolioHooks';
import { MagneticButton } from './MagneticButton';

interface FreelancingSectionProps {
  onInquire: (subject: string) => void;
}

const SERVICE_ACCENTS = [
  { text: 'text-work-teal', bar: '#80b3ad', glow: 'rgba(128, 179, 173, 0.22)' },
  { text: 'text-work-coral', bar: '#f48c68', glow: 'rgba(244, 140, 104, 0.22)' },
  { text: 'text-work-blue', bar: '#3c9bf2', glow: 'rgba(60, 155, 242, 0.22)' },
  { text: 'text-work-indigo', bar: '#7a60f9', glow: 'rgba(122, 96, 249, 0.20)' },
] as const;

const WORKFLOW_ACCENTS = [
  'text-work-teal',
  'text-work-coral',
  'text-work-blue',
  'text-work-indigo',
] as const;

const WORKFLOW_DOT_HEX = ['#2F6F68', '#C2532B', '#1B6EC2', '#5B3EE0'] as const;

const FREELANCE_SHOWCASE_FRAMES: Frame[] = [
  {
    id: 1,
    video:
      'https://cdn.21st.dev/assets/mirror/c7/c72edad406566d06615b8c711782465a1974f0f3b0b439b7347edc3974a9e215.mp4',
    defaultPos: { x: 0, y: 0, w: 4, h: 4 },
    mediaSize: 1,
    borderThickness: 4,
    borderSize: 86,
    isHovered: false,
    category: '01 · Full-Stack Web',
    title: 'Custom React & TypeScript Apps',
    description:
      'Responsive interfaces, interactive product builds, and clean modular TypeScript frontends ready for growth.',
    accent: '#80b3ad',
    subject: 'Custom Freelance Inquiry: Custom Web Application',
  },
  {
    id: 2,
    video: 'https://static.cdn-luma.com/files/58ab7363888153e3/WebGL%20Exported%20(1).mp4',
    defaultPos: { x: 4, y: 0, w: 4, h: 4 },
    mediaSize: 1,
    borderThickness: 4,
    borderSize: 86,
    isHovered: false,
    category: '02 · Applied AI',
    title: 'Grounded RAG & LLM Assistants',
    description:
      'Citation-grounded document Q&A workflows, vector retrieval pipelines, and guarded AI chat prototypes.',
    accent: '#f48c68',
    subject: 'Custom Freelance Inquiry: AI / RAG Assistant Prototype',
  },
  {
    id: 3,
    video:
      'https://cdn.21st.dev/assets/mirror/dc/dc9c6324746faed48effd0f84ee38fa1398ffc426baada0ee69e04b530e3c7d8.mp4',
    defaultPos: { x: 8, y: 0, w: 4, h: 4 },
    mediaSize: 1,
    borderThickness: 4,
    borderSize: 86,
    isHovered: false,
    category: '03 · Enterprise Backend',
    title: 'Java & FastAPI REST Services',
    description:
      'Structured backend APIs, service contracts, validation layers, and maintainable server-side architectures.',
    accent: '#3c9bf2',
    subject: 'Custom Freelance Inquiry: Java / FastAPI Backend Architecture',
  },
  {
    id: 4,
    video: 'https://static.cdn-luma.com/files/58ab7363888153e3/Exported%20Web%20Video.mp4',
    defaultPos: { x: 0, y: 4, w: 4, h: 4 },
    mediaSize: 1,
    borderThickness: 4,
    borderSize: 86,
    isHovered: false,
    category: '04 · Product Interfaces',
    title: 'Editorial Portfolio & Brand Sites',
    description:
      'Distinctive typography, dark/light theming, smooth micro-interactions, and clean SEO-ready structure.',
    accent: '#7a60f9',
    subject: 'Custom Freelance Inquiry: Editorial Website Build',
  },
  {
    id: 5,
    video:
      'https://cdn.21st.dev/assets/mirror/26/2656819e535252d98acaac11e3130e52b0bb6d7d7b0d53cac2cdc002b29cd282.mp4',
    defaultPos: { x: 4, y: 4, w: 4, h: 4 },
    mediaSize: 1,
    borderThickness: 4,
    borderSize: 86,
    isHovered: false,
    category: '05 · Machine Learning',
    title: 'Predictive ML & NLP Pipelines',
    description:
      'Reproducible Python training scripts, feature engineering, evaluation harnesses, and model API wrappers.',
    accent: '#80b3ad',
    subject: 'Custom Freelance Inquiry: ML / NLP Pipeline Integration',
  },
  {
    id: 6,
    video: 'https://static.cdn-luma.com/files/58ab7363888153e3/Animation%20Exported%20(4).mp4',
    defaultPos: { x: 8, y: 4, w: 4, h: 4 },
    mediaSize: 1,
    borderThickness: 4,
    borderSize: 86,
    isHovered: false,
    category: '06 · Data Layer',
    title: 'Oracle & SQL Schema Design',
    description:
      'Normalized PostgreSQL, MySQL, and Oracle schemas with tuned queries and reliable data integrity.',
    accent: '#f48c68',
    subject: 'Custom Freelance Inquiry: Database & SQL Optimization',
  },
  {
    id: 7,
    video: 'https://static.cdn-luma.com/files/58ab7363888153e3/Illustration%20Exported%20(1).mp4',
    defaultPos: { x: 0, y: 8, w: 4, h: 4 },
    mediaSize: 1,
    borderThickness: 4,
    borderSize: 86,
    isHovered: false,
    category: '07 · Automation',
    title: 'Document Indexing & Workflows',
    description:
      'Automated PDF ingestion, semantic chunking, structured extraction, and custom developer utilities.',
    accent: '#3c9bf2',
    subject: 'Custom Freelance Inquiry: AI Workflow Automation',
  },
  {
    id: 8,
    video: 'https://static.cdn-luma.com/files/58ab7363888153e3/Art%20Direction%20Exported.mp4',
    defaultPos: { x: 4, y: 8, w: 4, h: 4 },
    mediaSize: 1,
    borderThickness: 4,
    borderSize: 86,
    isHovered: false,
    category: '08 · UI Systems',
    title: 'Interactive Dashboards & Portals',
    description:
      'High-clarity analytics interfaces, searchable tables, and responsive client portals tailored to real workflows.',
    accent: '#7a60f9',
    subject: 'Custom Freelance Inquiry: Interactive Dashboard UI',
  },
  {
    id: 9,
    video:
      'https://cdn.21st.dev/assets/mirror/9a/9a94d5bc6d8a6dd70732a1b4938e233bd201da7761226abab9f2e618814b9c1b.mp4',
    defaultPos: { x: 8, y: 8, w: 4, h: 4 },
    mediaSize: 1,
    borderThickness: 4,
    borderSize: 86,
    isHovered: false,
    category: '09 · Delivery & CI/CD',
    title: 'Clean Handover & Deployment',
    description:
      'Dockerized environments, clear setup documentation, and full source-code ownership upon handover.',
    accent: '#80b3ad',
    subject: 'Custom Freelance Inquiry: End-to-End Software Delivery',
  },
];

export function FreelancingSection({ onInquire }: FreelancingSectionProps) {
  const { freelancing } = PORTFOLIO_CONFIG;
  const reducedMotion = usePrefersReducedMotion();
  const frames = useMemo(() => FREELANCE_SHOWCASE_FRAMES, []);
  const [showFrames, setShowFrames] = useState(false);
  const [autoplayMode, setAutoplayMode] = useState<'hover' | 'all'>('hover');
  const [activeFrame, setActiveFrame] = useState<Frame | null>(null);

  const focusedFrame = activeFrame ?? frames[0];

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative border-t border-hairline py-16 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Studio Split Showcase matching DynamicFrameLayout Editorial Architecture */}
        <div
          data-anim="reveal-section"
          className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12"
        >
          {/* Left Studio Column: Editorial Copy + Live Hovered Frame Inspector */}
          <div className="flex flex-col justify-between gap-7 lg:col-span-5">
            <div>
              <p className="font-mono text-xs tracking-wider text-work-indigo">
                03. Custom Freelancing
              </p>
              <h2
                id="services-heading"
                className="mt-3 font-display text-3xl font-bold leading-[1.08] tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]"
                style={{ textWrap: 'balance' }}
              >
                {freelancing.headline}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                {freelancing.subtitle}
              </p>
            </div>

            {/* Active Reel Focus Block (Updates live when hovering/tapping any of the 9 frames) */}
            <div className="border-y border-hairline py-5">
              <div className="flex items-center justify-between gap-3">
                <span
                  className="font-mono text-xs font-semibold tabular-nums"
                  style={{ color: focusedFrame.accent }}
                >
                  {focusedFrame.category}
                </span>
                <span className="font-mono text-[11px] text-muted tabular-nums">
                  {activeFrame ? 'Active Reel' : 'Hover or Tap Grid'}
                </span>
              </div>
              <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-ink">
                {focusedFrame.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {focusedFrame.description}
              </p>
              <button
                type="button"
                onClick={() =>
                  onInquire(
                    focusedFrame.subject ??
                      `Custom Freelance Inquiry: ${focusedFrame.title ?? 'Software Build'}`,
                  )
                }
                className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs font-semibold transition-opacity hover:opacity-80"
                style={{ color: focusedFrame.accent }}
              >
                <span>Inquire about this capability</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            {/* Primary CTA + DynamicFrameLayout Studio Controls */}
            <div className="flex flex-wrap items-center gap-2.5">
              <MagneticButton
                onClick={() => onInquire('Custom Freelance Project Inquiry')}
                className="btn-primary-sheen min-h-[44px] rounded-xl px-5 py-2.5 text-sm font-semibold"
              >
                <span>Discuss a Project</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>

              <button
                type="button"
                onClick={() => setShowFrames((prev) => !prev)}
                aria-pressed={showFrames}
                className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                  showFrames
                    ? 'border-work-teal bg-work-teal/15 text-ink'
                    : 'border-hairline bg-surface text-muted hover:border-work-teal/60 hover:text-ink'
                }`}
              >
                <FrameIcon className="h-3.5 w-3.5 text-work-teal" aria-hidden="true" />
                <span>{showFrames ? 'Frames: On' : 'Frames: Off'}</span>
              </button>

              <button
                type="button"
                onClick={() => setAutoplayMode((prev) => (prev === 'hover' ? 'all' : 'hover'))}
                aria-pressed={autoplayMode === 'all'}
                className={`inline-flex min-h-[44px] items-center rounded-xl border px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                  autoplayMode === 'all'
                    ? 'border-work-blue bg-work-blue/15 text-ink'
                    : 'border-hairline bg-surface text-muted hover:border-work-blue/60 hover:text-ink'
                }`}
              >
                <span>{autoplayMode === 'all' ? 'Motion: All' : 'Motion: Hover'}</span>
              </button>
            </div>
          </div>

          {/* Right Interactive 3x3 Expanding DynamicFrameLayout Showcase */}
          <div className="flex flex-col lg:col-span-7">
            <div className="mx-auto aspect-square w-full max-w-[560px] overflow-hidden rounded-2xl border border-hairline bg-[#0B0B0E] p-2 shadow-2xl sm:p-2.5 lg:ml-auto lg:mr-0">
              <DynamicFrameLayout
                frames={frames}
                className="h-full w-full"
                showFrames={showFrames}
                autoplayMode={autoplayMode}
                hoverSize={6}
                gapSize={5}
                onActiveFrameChange={setActiveFrame}
                onFrameClick={(frame) =>
                  onInquire(
                    frame.subject ?? `Custom Freelance Inquiry: ${frame.title ?? 'Software Build'}`,
                  )
                }
              />
            </div>
            <div className="mx-auto mt-3 flex w-full max-w-[560px] flex-wrap items-center justify-between gap-2 px-1 font-mono text-[11px] text-muted lg:ml-auto lg:mr-0">
              <span>Hover or tap tile to expand · Click to inquire</span>
              <span className="tabular-nums text-work-teal">3×3 Interactive Grid</span>
            </div>
          </div>
        </div>

        {/* 2x2 Architectural Service Scope Cards with 3D Tilt, Cursor Glow & Smooth Lift */}
        <div
          data-anim="stagger-group"
          className="mt-14 grid grid-cols-1 gap-5 sm:mt-16 sm:gap-6 md:grid-cols-2"
        >
          {freelancing.services.map((service, index) => {
            const accent = SERVICE_ACCENTS[index % SERVICE_ACCENTS.length];
            return (
              <TiltInteractiveCard
                key={service.id}
                disabled={reducedMotion}
                maxTilt={5}
                liftY={-6}
                glowColor={accent.glow}
                dataCursor="magnetic"
                className="surface-card flex flex-col justify-between overflow-hidden rounded-2xl p-5 sm:p-8 hover:shadow-[0_24px_56px_-22px_rgba(9,9,11,0.16)]"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
                  style={{ backgroundColor: accent.bar }}
                />

                <div className="relative z-10">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className={`font-mono text-xs font-semibold tabular-nums ${accent.text}`}>
                      0{index + 1}. Service
                    </span>
                    <span className="max-w-full truncate font-mono text-[11px] text-muted">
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
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-ink/90 sm:text-sm"
                      >
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${accent.text}`}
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
                    className={`inline-flex shrink-0 items-center gap-1 text-xs font-semibold whitespace-nowrap transition-opacity hover:opacity-80 ${accent.text}`}
                  >
                    <span>Inquire</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </TiltInteractiveCard>
            );
          })}
        </div>

        {/* Animated 4-Step Delivery Process with Connecting Line Draw-In */}
        <div className="mt-14 border-t border-hairline pt-10">
          <div
            data-anim="reveal-section"
            className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between"
          >
            <h3 className="font-display text-xl font-semibold tracking-tight text-ink">
              How{' '}
              <KeywordHighlight tone="indigo" variant="sweep">
                Custom Builds
              </KeywordHighlight>{' '}
              Work
            </h3>
            <p className="font-mono text-xs text-muted">
              Clear scope · Milestone delivery · Clean repository handover
            </p>
          </div>

          <WorkflowTimeline
            steps={freelancing.workflow}
            accentColors={WORKFLOW_ACCENTS}
            accentBarHex={WORKFLOW_DOT_HEX}
            reducedMotion={reducedMotion}
          />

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
