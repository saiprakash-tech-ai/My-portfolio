import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowDown, ArrowUpRight, FileText } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../config/portfolioData';
import { usePrefersReducedMotion } from '../hooks/usePortfolioHooks';
import { MagneticButton } from './MagneticButton';

interface HeroSectionProps {
  onOpenResume: () => void;
}

const MARQUEE_ITEMS = [
  'Java Backend Engineering',
  'Custom Freelancing',
  'Applied AI & Machine Learning',
  'Retrieval-Augmented Generation',
  'Hybrid CNN-Transformer Research',
  'Enterprise System Architecture',
  'Adversarial Robustness',
];

interface FocusDiscipline {
  id: string;
  index: string;
  shortLabel: string;
  title: string;
  summary: string;
  stack: string;
  nodes: [string, string, string];
}

const FOCUS_DISCIPLINES: FocusDiscipline[] = [
  {
    id: 'backend',
    index: '01',
    shortLabel: 'Backend',
    title: 'Enterprise Java & API Architecture',
    summary:
      'Production-grade Java EE modules, Oracle SQL queries, XML integrations, and CI/CD reliability at TCS.',
    stack: 'Java · Java EE · Oracle SQL · REST APIs · Jenkins',
    nodes: ['Client Request', 'Java Service Layer', 'Oracle Persistence'],
  },
  {
    id: 'ai',
    index: '02',
    shortLabel: 'AI & RAG',
    title: 'Grounded Generative AI & ML Pipelines',
    summary:
      'Retrieval-Augmented Generation workflows, NLP toxicity classification, and behavioral biometric modeling.',
    stack: 'Python · RAG · LLMs · Deep Learning · FastAPI',
    nodes: ['Knowledge Corpus', 'Vector Retrieval', 'Grounded Synthesis'],
  },
  {
    id: 'freelance',
    index: '03',
    shortLabel: 'Freelancing',
    title: 'Custom Web, API & Prototype Delivery',
    summary:
      'Tailored full-stack websites, clean REST APIs, and AI/RAG prototypes scoped with clear code handover.',
    stack: 'React · TypeScript · FastAPI · PostgreSQL',
    nodes: ['Scope & Spec', 'Architecture Build', 'Clean Handover'],
  },
  {
    id: 'research',
    index: '04',
    shortLabel: 'Research',
    title: 'Adversarial Robustness in Medical AI',
    summary:
      'Ongoing M.Tech thesis evaluating Hybrid CNN-Transformer MRI models under multi-attack perturbations.',
    stack: 'Hybrid CNN-ViT · FGSM / PGD · Medical Imaging',
    nodes: ['MRI Local Stem', 'Global Attention', 'Multi-Attack Audit'],
  },
];

function BlueprintSchematic({ discipline }: { discipline: FocusDiscipline }) {
  return (
    <svg
      viewBox="0 0 420 156"
      className="h-auto w-full"
      role="img"
      aria-label={`${discipline.title} architectural flow diagram`}
    >
      {/* Subtle coordinate lines */}
      <line x1="20" y1="24" x2="400" y2="24" stroke="currentColor" strokeOpacity="0.08" />
      <line x1="20" y1="132" x2="400" y2="132" stroke="currentColor" strokeOpacity="0.08" />
      <line
        x1="76"
        y1="78"
        x2="344"
        y2="78"
        stroke="currentColor"
        strokeOpacity="0.45"
        strokeWidth="1.5"
        className="animate-signal-flow"
      />

      {discipline.nodes.map((node, i) => {
        const cx = 76 + i * 134;
        const isCenter = i === 1;
        return (
          <g key={node}>
            <rect
              x={cx - 56}
              y="46"
              width="112"
              height="64"
              rx="12"
              fill={isCenter ? 'currentColor' : 'transparent'}
              fillOpacity={isCenter ? '0.09' : '0'}
              stroke="currentColor"
              strokeOpacity={isCenter ? '0.7' : '0.28'}
              strokeWidth={isCenter ? '1.5' : '1'}
            />
            <text
              x={cx}
              y="72"
              textAnchor="middle"
              fill="currentColor"
              fillOpacity="0.55"
              fontSize="9"
              fontFamily="JetBrains Mono, monospace"
            >
              0{i + 1}
            </text>
            <text
              x={cx}
              y="91"
              textAnchor="middle"
              fill="currentColor"
              fontSize="10.5"
              fontWeight="600"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              {node}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function HeroSection({ onOpenResume }: HeroSectionProps) {
  const { profile } = PORTFOLIO_CONFIG;
  const reducedMotion = usePrefersReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reducedMotion || paused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % FOCUS_DISCIPLINES.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [reducedMotion, paused]);

  const activeDiscipline = FOCUS_DISCIPLINES[activeIndex];

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden pt-20"
    >
      {/* Precision architectural grid backdrop */}
      <div
        aria-hidden="true"
        className="bg-architectural-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_78%_64%_at_50%_38%,#000_28%,transparent_100%)]"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-5 py-12 sm:px-8 sm:py-16">
        {/* Main Editorial Split Grid */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Typographic Column (7 cols) */}
          <div className="flex flex-col justify-center gap-6 lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs sm:text-sm text-muted"
            >
              <span className="text-ink font-medium">System Engineer</span>
              <span aria-hidden="true">·</span>
              <span>Tata Consultancy Services</span>
              <span aria-hidden="true">·</span>
              <span>M.Tech CSE</span>
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-[clamp(2.8rem,6.2vw,5.15rem)] font-bold leading-[1.02] tracking-tight text-ink"
            >
              <span className="block">{profile.fullName}</span>
              <span className="text-gradient-editorial mt-1.5 block text-[clamp(1.65rem,3.1vw,2.65rem)] font-semibold leading-[1.15]">
                {profile.tagline}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-xl text-base leading-relaxed text-muted sm:text-[1.05rem]"
            >
              {profile.summary}
            </motion.p>

            {/* Primary & Quiet Secondary Actions */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-3.5 pt-2"
            >
              <MagneticButton
                onClick={() => scrollToSection('projects')}
                className="btn-primary-sheen min-h-[48px] rounded-xl px-6 py-3 text-sm font-semibold"
              >
                <span>Explore Selected Work</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>

              <MagneticButton
                onClick={onOpenResume}
                className="min-h-[48px] rounded-xl border border-hairline bg-surface px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-ink/45"
              >
                <FileText className="h-4 w-4 text-muted" aria-hidden="true" />
                <span>{profile.links.resumePdfUrl ? 'Download Resume' : 'Resume Preview'}</span>
              </MagneticButton>
            </motion.div>
          </div>

          {/* Right Interactive 2D Architectural Studio Panel (5 cols — Zero 3D) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="lg:col-span-5 flex"
          >
            <div className="surface-card flex w-full flex-col justify-between rounded-2xl p-6 sm:p-7">
              {/* Top Row */}
              <div className="flex items-center justify-between gap-4 border-b border-hairline pb-4">
                <span className="font-mono text-xs text-muted">Engineering Focus</span>
                <span className="font-mono text-xs text-ink tabular-nums">
                  {activeDiscipline.index} / 0{FOCUS_DISCIPLINES.length}
                </span>
              </div>

              {/* Interactive Discipline Tabs */}
              <div
                role="tablist"
                aria-label="Engineering disciplines"
                className="mt-4 grid grid-cols-2 gap-1.5 sm:grid-cols-4"
              >
                {FOCUS_DISCIPLINES.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveIndex(idx)}
                      className={`min-h-[36px] rounded-lg px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-all ${
                        isActive
                          ? 'bg-primary text-primary-foreground font-semibold'
                          : 'bg-canvas text-muted hover:text-ink border border-hairline'
                      }`}
                    >
                      {item.shortLabel}
                    </button>
                  );
                })}
              </div>

              {/* Dynamic 2D Architectural Blueprint + Narrative */}
              <div className="my-5 flex flex-1 flex-col justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeDiscipline.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-4"
                  >
                    <div className="rounded-xl border border-hairline bg-canvas/80 px-3 py-4 text-ink">
                      <BlueprintSchematic discipline={activeDiscipline} />
                    </div>

                    <div>
                      <h2 className="font-display text-lg font-semibold tracking-tight text-ink">
                        {activeDiscipline.title}
                      </h2>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">
                        {activeDiscipline.summary}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Bottom Stack Line */}
              <div className="border-t border-hairline pt-4">
                <p className="truncate font-mono text-[11px] text-muted">
                  {activeDiscipline.stack}
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Editorial Credential Strip (Clean Hairline Architecture) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 grid grid-cols-1 divide-y divide-hairline border-y border-hairline sm:grid-cols-3 sm:divide-x sm:divide-y-0"
        >
          <div className="py-5 sm:pr-6">
            <p className="font-mono text-xs text-muted">Current Role</p>
            <p className="mt-1.5 font-display text-base font-semibold text-ink">
              Tata Consultancy Services (TCS)
            </p>
            <p className="mt-0.5 text-xs text-muted">System Engineer · Java Backend</p>
          </div>

          <div className="py-5 sm:px-6">
            <p className="font-mono text-xs text-muted">Postgraduate Research</p>
            <p className="mt-1.5 font-display text-base font-semibold text-ink">
              M.Tech in Computer Science &amp; Engg.
            </p>
            <p className="mt-0.5 text-xs text-muted">Pursuing · Adversarial Medical AI</p>
          </div>

          <div className="py-5 sm:pl-6">
            <p className="font-mono text-xs text-muted">Freelancing</p>
            <p className="mt-1.5 font-display text-base font-semibold text-ink">
              Custom Software &amp; AI Solutions
            </p>
            <p className="mt-0.5 text-xs text-muted">Websites · REST APIs · RAG Prototypes</p>
          </div>
        </motion.div>

        {/* Quiet Scroll Cue */}
        <div className="mt-7 flex items-center justify-between">
          <button
            type="button"
            onClick={() => scrollToSection('about')}
            aria-label="Scroll to About section"
            className="group inline-flex items-center gap-2.5 text-xs font-medium text-muted transition-colors hover:text-ink"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-hairline bg-surface transition-transform duration-200 group-hover:translate-y-0.5">
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span>Scroll to explore</span>
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('services')}
            className="hidden sm:inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors hover:text-ink"
          >
            <span>Available for custom freelance builds</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Subtle Editorial Marquee Divider Ribbon */}
      <div
        aria-hidden="true"
        className="relative z-10 w-full overflow-hidden border-y border-hairline bg-surface/50 py-3"
      >
        <div className="animate-marquee flex items-center gap-8 font-mono text-xs tracking-wide text-muted">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((label, idx) => (
            <span key={idx} className="inline-flex items-center gap-8 whitespace-nowrap">
              <span>{label}</span>
              <span className="text-ink/35">/</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
