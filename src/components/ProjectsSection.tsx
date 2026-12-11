import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight, ExternalLink, Github, Layers, X } from 'lucide-react';
import { AnimatedCounter, KeywordHighlight, TiltProjectCard } from '../animations/MotionPrimitives';
import { PORTFOLIO_CONFIG } from '../config/portfolioData';
import { usePrefersReducedMotion } from '../hooks/usePortfolioHooks';
import type { ProjectCategory, ProjectItem } from '../types/portfolio';

const CATEGORIES: { id: ProjectCategory; label: string }[] = [
  { id: 'All', label: 'All Projects' },
  { id: 'Artificial Intelligence', label: 'Artificial Intelligence' },
  { id: 'Machine Learning', label: 'Machine Learning' },
  { id: 'Backend Engineering', label: 'Backend' },
  { id: 'Research', label: 'Research' },
];

interface CardPalette {
  bg: string;
  border: string;
  titleColor: string;
  bodyColor: string;
  metaColor: string;
  eyebrowColor: string;
  badgeClasses: string;
  span: string;
}

/**
 * Signature Selected Work matte bento palette (Portfolio 9 reference):
 * - Applied AI & RAG -> Sage Teal (#80b3ad)
 * - Machine Learning Flows -> Warm Coral (#f48c68)
 * - Behavioral Security -> Sky Blue (#3c9bf2)
 * - Multi-Label NLP -> Indigo Violet (#7a60f9)
 * - M.Tech Research Flagship -> Deep Obsidian (#141418) with Warm Coral (#f48c68) accents
 */
function getCardPalette(projectId: string, isFilteredSingle: boolean): CardPalette {
  const span = isFilteredSingle ? 'md:col-span-12' : '';

  switch (projectId) {
    case 'clinical-guidelines-rag':
      return {
        bg: 'bg-[#80b3ad]',
        border: 'border-black/10',
        titleColor: 'text-[#09090B]',
        bodyColor: 'text-[#09090B]/80',
        metaColor: 'text-[#09090B]/70',
        eyebrowColor: 'text-[#09090B]/75',
        badgeClasses: 'border-[#09090B]/20 bg-[#09090B]/10 text-[#09090B]',
        span: span || 'md:col-span-7',
      };
    case 'encrypted-network-traffic':
      return {
        bg: 'bg-[#f48c68]',
        border: 'border-black/10',
        titleColor: 'text-[#09090B]',
        bodyColor: 'text-[#09090B]/80',
        metaColor: 'text-[#09090B]/70',
        eyebrowColor: 'text-[#09090B]/75',
        badgeClasses: 'border-[#09090B]/20 bg-[#09090B]/10 text-[#09090B]',
        span: span || 'md:col-span-5',
      };
    case 'keystroke-dynamics-auth':
      return {
        bg: 'bg-[#3c9bf2]',
        border: 'border-black/10',
        titleColor: 'text-[#09090B]',
        bodyColor: 'text-[#09090B]/82',
        metaColor: 'text-[#09090B]/72',
        eyebrowColor: 'text-[#09090B]/78',
        badgeClasses: 'border-[#09090B]/20 bg-[#09090B]/10 text-[#09090B]',
        span: span || 'md:col-span-5',
      };
    case 'toxic-comments-detection':
      return {
        bg: 'bg-[#7a60f9]',
        border: 'border-white/15',
        titleColor: 'text-white',
        bodyColor: 'text-white/88',
        metaColor: 'text-white/75',
        eyebrowColor: 'text-white/85',
        badgeClasses: 'border-white/25 bg-white/15 text-white',
        span: span || 'md:col-span-7',
      };
    default:
      // Brain Tumor Hybrid CNN-Transformer M.Tech Research Flagship
      return {
        bg: 'bg-[#141418]',
        border: 'border-white/12',
        titleColor: 'text-[#FAFAFA]',
        bodyColor: 'text-[#D4D4D8]',
        metaColor: 'text-[#A1A1AA]',
        eyebrowColor: 'text-[#f48c68]',
        badgeClasses: 'border-[#f48c68]/35 bg-[#f48c68]/15 text-[#f48c68]',
        span: 'md:col-span-12',
      };
  }
}

function ProjectCardVisual({
  project,
  reducedMotion,
}: {
  project: ProjectItem;
  reducedMotion: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ['start end', 'end start'],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], reducedMotion ? [0, 0] : [-12, 12]);

  const hoverOverlay = (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex flex-col justify-end bg-gradient-to-t from-[#09090B]/95 via-[#09090B]/78 to-transparent p-4 opacity-0 translate-y-3 transition-all duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0"
    >
      <div className="flex items-center justify-between gap-2">
        <p className="truncate font-display text-xs sm:text-sm font-semibold text-white">
          {project.title}
        </p>
        <span className="shrink-0 font-mono text-[10px] font-semibold text-[#80b3ad]">
          Inspect →
        </span>
      </div>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {project.techStack.slice(0, 4).map((tech) => (
          <span
            key={tech}
            className="rounded border border-white/15 bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-zinc-200"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );

  if (project.visualType === 'image' && project.coverImage && !failed) {
    return (
      <div
        ref={frameRef}
        className="relative h-full w-full overflow-hidden rounded-t-2xl border-x border-t border-black/15 bg-[#09090B] shadow-xl"
      >
        <motion.img
          src={project.coverImage}
          alt={`Architectural preview for ${project.title}`}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          style={{ y: parallaxY }}
          className="h-[114%] -mt-[7%] w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-[1.07] will-change-transform"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent"
        />
        {hoverOverlay}
      </div>
    );
  }

  if (project.visualType === 'keystroke-svg') {
    return (
      <div
        ref={frameRef}
        className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-t-2xl border-x border-t border-black/15 bg-[#09090B]/92 p-5 shadow-xl"
      >
        <div className="flex items-center justify-between font-mono text-[10px] text-[#3c9bf2]">
          <span>CADENCE SIGNATURE</span>
          <span className="text-[#80b3ad]">DWELL / FLIGHT</span>
        </div>
        <svg
          viewBox="0 0 360 110"
          className="my-2 w-full transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-[1.04]"
          aria-hidden="true"
        >
          <path
            d="M 10 82 Q 46 34, 82 64 T 156 42 T 232 68 T 308 32 T 352 60"
            fill="none"
            stroke="#3c9bf2"
            strokeWidth="2.2"
            strokeOpacity="0.95"
            className="animate-signal-flow"
          />
          {[32, 82, 134, 188, 240, 294, 336].map((x, idx) => (
            <rect
              key={x}
              x={x - 12}
              y={idx % 2 === 0 ? 74 : 66}
              width="24"
              height={idx % 2 === 0 ? 22 : 30}
              rx="4"
              fill={idx % 2 === 0 ? '#80b3ad' : '#f48c68'}
              fillOpacity={idx % 2 === 0 ? '0.45' : '0.5'}
            />
          ))}
        </svg>
        {hoverOverlay}
      </div>
    );
  }

  return (
    <div
      ref={frameRef}
      className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-t-2xl border-x border-t border-white/15 bg-[#09090B]/92 p-4 sm:p-5 shadow-xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-[#80b3ad]">
        <span>NLP MODERATION PIPELINE</span>
        <span className="text-[#f48c68]">MULTI-LABEL SCORING</span>
      </div>
      <div className="my-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-2.5 transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-[1.02]">
        {project.architectureStages.slice(0, 3).map((stage, i) => {
          const stepColor =
            i === 0 ? 'text-[#80b3ad]' : i === 1 ? 'text-[#3c9bf2]' : 'text-[#f48c68]';
          return (
            <div key={stage.label} className="rounded-xl border border-white/10 bg-[#141418] p-2.5 sm:p-3">
              <span className={`font-mono text-[10px] font-semibold ${stepColor}`}>0{i + 1}</span>
              <p className="mt-1 font-display text-xs font-semibold text-[#FAFAFA]">
                {stage.label}
              </p>
              <p className="mt-0.5 text-[11px] leading-snug text-[#A1A1AA]">{stage.detail}</p>
            </div>
          );
        })}
      </div>
      {hoverOverlay}
    </div>
  );
}

export function ProjectsSection() {
  const { projects } = PORTFOLIO_CONFIG;
  const reducedMotion = usePrefersReducedMotion();
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return projects;
    return projects.filter((p) => p.categories.includes(activeCategory));
  }, [projects, activeCategory]);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative border-t border-hairline py-16 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Editorial Header */}
        <div
          data-anim="reveal-section"
          className="mb-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-wider text-work-teal">02. Selected Work</p>
            <h2
              id="projects-heading"
              className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.08] tracking-tight text-ink"
            >
              <KeywordHighlight tone="teal" variant="underline">
                Applied AI
              </KeywordHighlight>
              , Backend &amp;{' '}
              <KeywordHighlight tone="coral" variant="sweep">
                Research
              </KeywordHighlight>{' '}
              Projects
            </h2>
            <p className="mt-3 text-sm sm:text-base text-muted">
              Each system highlights real architecture, design trade-offs, and transparent scope.
              Select any card to inspect the full case study.
            </p>
          </div>

          <span className="font-mono text-xs text-muted tabular-nums">
            Showing <AnimatedCounter value={filteredProjects.length} reducedMotion={reducedMotion} /> of{' '}
            <AnimatedCounter value={projects.length} reducedMotion={reducedMotion} />
          </span>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mb-10 flex flex-wrap items-center gap-2"
        >
          {CATEGORIES.map((category) => {
            const active = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(category.id)}
                className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-primary text-primary-foreground font-semibold'
                    : 'border border-hairline bg-surface text-muted hover:border-work-teal/60 hover:text-ink'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Signature Solid-Color Matte Bento Grid with 3D Tilt & Hover Overlay Reveal */}
        <div data-anim="stagger-group" className="grid grid-cols-1 gap-6 md:grid-cols-12">
          {filteredProjects.map((project, index) => {
            const palette = getCardPalette(project.id, filteredProjects.length === 1);
            const isFlagshipWide = palette.span === 'md:col-span-12';

            return (
              <TiltProjectCard
                key={project.id}
                disabled={reducedMotion}
                maxTilt={isFlagshipWide ? 3.5 : 5.5}
                onClick={() => setSelectedProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedProject(project);
                  }
                }}
                ariaLabel={`Open case study for ${project.title}`}
                className={`group flex cursor-pointer flex-col justify-between overflow-hidden rounded-[1.75rem] border ${palette.border} ${palette.bg} ${palette.span} transition-shadow duration-300 hover:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.45)] ${
                  isFlagshipWide
                    ? 'min-h-[380px] sm:min-h-[410px] md:flex-row'
                    : 'min-h-[420px] sm:min-h-[450px]'
                }`}
              >
                {/* Card Header Content */}
                <div
                  className={`relative z-10 flex flex-col justify-between gap-4 p-5 sm:p-8 ${
                    isFlagshipWide ? 'md:w-[54%] md:p-10' : ''
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-3 font-mono text-xs">
                      <span className={`truncate font-semibold ${palette.eyebrowColor}`}>
                        0{index + 1} · {project.status}
                      </span>
                      <span
                        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${palette.badgeClasses}`}
                      >
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>

                    <h3
                      className={`font-display text-xl font-bold leading-tight tracking-tight sm:text-[1.75rem] ${palette.titleColor}`}
                    >
                      {project.title}
                    </h3>

                    <p className={`max-w-lg text-sm leading-relaxed ${palette.bodyColor}`}>
                      {project.shortDescription}
                    </p>
                  </div>

                  <p className={`font-mono text-[11px] font-medium ${palette.metaColor}`}>
                    {project.techStack.slice(0, 4).join(' · ')}
                  </p>
                </div>

                {/* Card Media / Blueprint Visual */}
                <div
                  className={`relative z-10 px-4 pt-2 sm:px-6 ${
                    isFlagshipWide
                      ? 'h-[220px] md:h-auto md:w-[46%] md:px-0 md:pr-8 md:pt-8'
                      : project.visualType === 'image'
                        ? 'mt-auto h-[195px] sm:h-[210px]'
                        : 'mt-auto min-h-[185px] sm:h-[210px]'
                  }`}
                >
                  <ProjectCardVisual project={project} reducedMotion={reducedMotion} />
                </div>
              </TiltProjectCard>
            );
          })}
        </div>
      </div>

      {/* Expandable Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="surface-card max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-canvas p-5 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-hairline pb-5">
                <div>
                  <p className="font-mono text-xs text-work-teal">
                    {selectedProject.categories.join(' · ')} / {selectedProject.status}
                  </p>
                  <h3
                    id="case-study-title"
                    className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink"
                  >
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close case study"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-hairline bg-surface text-muted transition-colors hover:border-work-teal hover:text-ink"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-6 space-y-7">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <h4 className="font-display text-sm font-semibold text-work-coral">
                      Problem Statement
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {selectedProject.problemStatement}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-display text-sm font-semibold text-work-teal">
                      Proposed Solution
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {selectedProject.proposedSolution}
                    </p>
                  </div>
                </div>

                {/* System Architecture Pipeline */}
                <div className="border-y border-hairline py-6">
                  <div className="mb-4 flex items-center gap-2">
                    <Layers className="h-4 w-4 text-work-blue" aria-hidden="true" />
                    <h4 className="font-display text-sm font-semibold text-ink">
                      System Architecture Flow
                    </h4>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
                    {selectedProject.architectureStages.map((stage, idx) => (
                      <div key={stage.label} className="space-y-1">
                        <span className="font-mono text-[11px] font-semibold text-work-blue tabular-nums">
                          0{idx + 1}
                        </span>
                        <p className="font-display text-sm font-semibold text-ink">{stage.label}</p>
                        <p className="text-xs leading-relaxed text-muted">{stage.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <h4 className="font-display text-sm font-semibold text-work-indigo">
                      My Contribution
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {selectedProject.contribution}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-display text-sm font-semibold text-work-teal">
                      Verified Outcomes
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {selectedProject.verifiedResults ??
                        'Quantitative metrics are intentionally withheld until formally validated.'}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-4 border-t border-hairline pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <p className="font-mono text-xs text-muted">
                    Stack: {selectedProject.techStack.join(' · ')}
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    {selectedProject.githubUrl ? (
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-hairline px-3.5 text-xs font-medium text-ink hover:border-work-blue"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>View Repository</span>
                      </a>
                    ) : (
                      <span className="font-mono text-xs text-muted">
                        Repository available on request
                      </span>
                    )}
                    {selectedProject.liveDemoUrl && (
                      <a
                        href={selectedProject.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary-sheen inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-4 text-xs font-semibold"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
