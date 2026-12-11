import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Award,
  Building2,
  CheckCircle2,
  ChevronDown,
  CircleDot,
  Clock3,
  ExternalLink,
  GraduationCap,
  ShieldCheck,
  X,
} from 'lucide-react';
import { KeywordHighlight } from '../animations/MotionPrimitives';
import { PORTFOLIO_CONFIG } from '../config/portfolioData';
import type { CertificationItem } from '../types/portfolio';

const RESEARCH_STAGES = [
  {
    id: 'mri-input',
    title: 'MRI Slice Input',
    short: 'MRI Input',
    detail:
      'Standardized multi-class brain MRI slices undergo deterministic normalization and patient-disjoint split handling.',
  },
  {
    id: 'cnn-stem',
    title: 'CNN Local Feature Stem',
    short: 'CNN Stem',
    detail:
      'Early convolutional blocks extract high-frequency spatial edges, localized tumor margins, and anatomical textures.',
  },
  {
    id: 'transformer',
    title: 'Transformer Encoder',
    short: 'Self-Attention',
    detail:
      'Projected feature tokens pass through multi-head self-attention layers to model global cross-region anatomical context.',
  },
  {
    id: 'attack-probe',
    title: 'Multi-Attack Stress Probe',
    short: 'Attack Eval',
    detail:
      'Controlled perturbation budgets (FGSM, PGD, optimization-based, and transfer attacks) probe decision boundary stability.',
  },
  {
    id: 'robustness-head',
    title: 'Robustness Quantification',
    short: 'Robustness Head',
    detail:
      'Compares clean versus perturbed class predictions to quantify architectural sensitivity with verified experimental rigor.',
  },
] as const;

export function ExperienceSection() {
  const { experience, research, education, certifications, profile } = PORTFOLIO_CONFIG;

  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    'java-backend': true,
    'oracle-xml-apis': false,
  });
  const [selectedStageId, setSelectedStageId] = useState<string>(RESEARCH_STAGES[1].id);
  const [activeCert, setActiveCert] = useState<CertificationItem | null>(null);

  const verifiedEducation = education.filter((edu) => !edu.isConfigurablePlaceholder);
  const selectedStage =
    RESEARCH_STAGES.find((stage) => stage.id === selectedStageId) ?? RESEARCH_STAGES[0];

  const toggleItem = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  useEffect(() => {
    if (!activeCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeCert]);

  const handleCardMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative border-t border-hairline py-16 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header */}
        <div data-anim="reveal-section" className="mb-12 max-w-3xl sm:mb-14">
          <p className="font-mono text-xs tracking-wider text-work-blue">
            04. Experience, Research &amp; Education
          </p>
          <h2
            id="experience-heading"
            className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.08] tracking-tight text-ink"
          >
            Production Engineering &amp;{' '}
            <KeywordHighlight tone="blue" variant="underline">
              Postgraduate Research
            </KeywordHighlight>
          </h2>
        </div>

        {/* Part A: Professional Experience (TCS) */}
        <div>
          {experience.map((item) => (
            <div key={item.id} className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4">
                <div className="surface-card lg:sticky lg:top-24 rounded-2xl p-6 sm:p-7">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-work-blue/35 bg-work-blue/10 text-work-blue">
                    <Building2 className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <p className="mt-5 font-mono text-xs text-work-blue">
                    {item.timeframeLabel} · {item.employmentType}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink">
                    {item.organization}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-work-teal">{item.role}</p>
                  <p className="mt-4 text-sm leading-relaxed text-muted">{item.summary}</p>

                  <div className="mt-6 flex items-start gap-2.5 border-t border-hairline pt-4 text-xs text-muted">
                    <ShieldCheck
                      className="mt-0.5 h-4 w-4 shrink-0 text-work-teal"
                      aria-hidden="true"
                    />
                    <p>{item.confidentialityNote}</p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-8 relative pl-7 sm:pl-10">
                <div
                  aria-hidden="true"
                  className="absolute bottom-3 left-2 top-3 w-[2px] bg-gradient-to-b from-[#3c9bf2] via-[#80b3ad] to-[#f48c68] sm:left-3"
                />

                <div className="space-y-4">
                  {item.responsibilities.map((resp, idx) => {
                    const isOpen = !!expandedIds[resp.id];
                    return (
                      <div
                        key={resp.id}
                        onMouseMove={handleCardMove}
                        className="surface-card spotlight-surface relative rounded-2xl"
                      >
                        <span
                          aria-hidden="true"
                          className={`absolute -left-[25px] top-7 h-3 w-3 rounded-full border-2 bg-canvas sm:-left-[33px] ${
                            isOpen
                              ? 'border-work-blue bg-work-blue'
                              : 'border-work-teal/70'
                          }`}
                        />

                        <button
                          type="button"
                          onClick={() => toggleItem(resp.id)}
                          aria-expanded={isOpen}
                          aria-controls={`exp-panel-${resp.id}`}
                          className="relative z-10 flex w-full items-start justify-between gap-4 p-5 sm:p-6 text-left"
                        >
                          <div className="space-y-1.5">
                            <div className="flex flex-wrap items-center gap-3">
                              <span className="font-mono text-xs font-semibold text-work-blue tabular-nums">
                                0{idx + 1}
                              </span>
                              <h4 className="font-display text-base sm:text-lg font-semibold text-ink">
                                {resp.area}
                              </h4>
                            </div>
                            <p className="text-sm text-muted">{resp.summary}</p>
                          </div>
                          <span
                            aria-hidden="true"
                            className={`mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-hairline bg-canvas text-muted transition-transform duration-200 ${
                              isOpen ? 'rotate-180 border-work-blue/50 text-work-blue' : ''
                            }`}
                          >
                            <ChevronDown className="h-4 w-4" />
                          </span>
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              id={`exp-panel-${resp.id}`}
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                              className="relative z-10 overflow-hidden"
                            >
                              <div className="border-t border-hairline px-5 pb-6 pt-4 sm:px-6">
                                <p className="text-sm leading-relaxed text-ink/90">
                                  {resp.details}
                                </p>
                                <p className="mt-4 font-mono text-xs text-muted">
                                  Stack: {resp.technologies.join(' · ')}
                                </p>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Part B: Ongoing M.Tech Research Spotlight (Selected Work Coral + Teal) */}
        <div id="research" data-anim="reveal-section" className="mt-20 border-t border-hairline pt-16">
          <div className="mb-8 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="font-mono text-xs font-medium text-work-coral">
                Ongoing M.Tech Thesis · {research.publicationStatus}
              </p>
              <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold leading-snug tracking-tight text-ink">
                {research.title}
              </h3>
            </div>
            <span className="font-mono text-xs text-work-teal">{research.program}</span>
          </div>

          <div className="surface-card rounded-2xl p-5 sm:p-8">
            <p className="max-w-3xl text-sm sm:text-base leading-relaxed text-muted">
              {research.objective}
            </p>

            {/* Interactive 5-stage Hybrid CNN-Transformer Signal Flow (identical visual on desktop & mobile) */}
            <div className="mt-6 overflow-x-auto rounded-xl border border-hairline/70 bg-canvas/50 px-2 py-2 sm:mt-7 sm:rounded-none sm:border-0 sm:bg-transparent sm:px-0 sm:pb-2">
              <svg
                viewBox="0 0 920 120"
                className="min-w-[560px] w-full text-ink sm:min-w-[660px]"
                role="img"
                aria-label="Interactive Hybrid CNN-Transformer adversarial evaluation pipeline"
              >
                <defs>
                  <linearGradient id="researchFlowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#80b3ad" />
                    <stop offset="50%" stopColor="#3c9bf2" />
                    <stop offset="100%" stopColor="#f48c68" />
                  </linearGradient>
                </defs>
                <line
                  x1="92"
                  y1="60"
                  x2="828"
                  y2="60"
                  stroke="url(#researchFlowGrad)"
                  strokeOpacity="0.85"
                  strokeWidth="2.2"
                  className="animate-signal-flow"
                />
                {RESEARCH_STAGES.map((node, index) => {
                  const cx = 92 + index * 184;
                  const active = selectedStageId === node.id;
                  return (
                    <g
                      key={node.id}
                      onClick={() => setSelectedStageId(node.id)}
                      className="cursor-pointer"
                    >
                      <rect
                        x={cx - 72}
                        y="22"
                        width="144"
                        height="76"
                        rx="12"
                        fill="var(--bg-primary)"
                        stroke={active ? '#f48c68' : '#80b3ad'}
                        strokeOpacity={active ? '0.95' : '0.35'}
                        strokeWidth={active ? '2' : '1.2'}
                      />
                      <text
                        x={cx}
                        y="50"
                        textAnchor="middle"
                        fill={active ? '#f48c68' : '#80b3ad'}
                        fontSize="10"
                        fontWeight="600"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        0{index + 1}
                      </text>
                      <text
                        x={cx}
                        y="73"
                        textAnchor="middle"
                        fill="currentColor"
                        fontSize="12.5"
                        fontWeight="600"
                        fontFamily="Plus Jakarta Sans, sans-serif"
                      >
                        {node.short}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="mt-5 flex flex-wrap gap-1.5 sm:mt-3">
              {RESEARCH_STAGES.map((stage, index) => {
                const active = selectedStageId === stage.id;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setSelectedStageId(stage.id)}
                    aria-pressed={active}
                    className={`min-h-[36px] rounded-lg px-3 py-1 font-mono text-xs whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-[#f48c68] text-[#09090B] font-semibold'
                        : 'border border-hairline bg-canvas text-muted hover:border-work-coral/60 hover:text-ink'
                    }`}
                  >
                    0{index + 1}. {stage.short}
                  </button>
                );
              })}
            </div>

            <div className="mt-5 border-t border-hairline pt-4">
              <p className="font-display text-sm font-semibold text-work-coral">
                {selectedStage.title}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-muted">{selectedStage.detail}</p>
            </div>

            {/* Compact Progress Milestones */}
            <div className="mt-6 grid grid-cols-1 gap-4 border-t border-hairline pt-6 sm:grid-cols-2 lg:grid-cols-4">
              {research.progressMilestones.map((m) => {
                const Icon =
                  m.state === 'Completed'
                    ? CheckCircle2
                    : m.state === 'In Progress'
                      ? Clock3
                      : CircleDot;
                const stateColor =
                  m.state === 'Completed'
                    ? 'text-work-teal'
                    : m.state === 'In Progress'
                      ? 'text-work-coral'
                      : 'text-work-blue';
                return (
                  <div key={m.phase} className="space-y-1">
                    <div className={`flex items-center gap-1.5 font-mono text-[11px] font-medium ${stateColor}`}>
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{m.state}</span>
                    </div>
                    <p className="font-display text-sm font-semibold text-ink">{m.phase}</p>
                    <p className="text-xs leading-relaxed text-muted">{m.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Part C: Verified Education (Indigo) & Certification (Teal) */}
        <div
          id="education"
          data-anim="stagger-group"
          className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-12"
        >
          {verifiedEducation.map((edu) => (
            <div
              key={edu.id}
              data-anim="stagger-item"
              className="surface-card lg:col-span-6 flex flex-col justify-between rounded-2xl p-6 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 font-mono text-xs text-work-indigo">
                    <GraduationCap className="h-4 w-4" aria-hidden="true" />
                    <span>Education</span>
                  </span>
                  <span className="font-mono text-xs font-medium text-work-indigo">
                    {edu.status}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-ink">
                  {edu.degree}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Postgraduate specialization centered on artificial intelligence, deep learning,
                  adversarial medical imaging, and scalable software architecture.
                </p>
              </div>
              <p className="mt-5 border-t border-hairline pt-4 font-mono text-xs text-muted">
                {edu.focusAreas.join(' · ')}
              </p>
            </div>
          ))}

          {certifications.map((cert) => (
            <article
              key={cert.id}
              data-anim="stagger-item"
              className="surface-card lg:col-span-6 flex flex-col justify-between rounded-2xl p-6 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 font-mono text-xs text-work-teal">
                    <Award className="h-4 w-4" aria-hidden="true" />
                    <span>{cert.issuer}</span>
                  </span>
                  <span className="font-mono text-xs font-medium text-work-teal">
                    {cert.status}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-ink">
                  {cert.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{cert.credentialSummary}</p>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
                <p className="min-w-0 truncate font-mono text-xs text-muted">
                  {cert.skillsCovered.join(' · ')}
                </p>
                <div className="flex shrink-0 items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveCert(cert)}
                    className="text-xs font-semibold text-work-teal whitespace-nowrap transition-opacity hover:opacity-80"
                  >
                    View Credential
                  </button>
                  {cert.verificationUrl && (
                    <a
                      href={cert.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-muted hover:text-work-blue"
                    >
                      <span>Verify</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Certificate Preview Modal */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 sm:p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="surface-card w-full max-w-xl rounded-2xl bg-canvas p-5 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-hairline pb-4">
                <div>
                  <p className="font-mono text-xs text-muted">{activeCert.issuer}</p>
                  <h3 id="cert-modal-title" className="mt-1 font-display text-xl sm:text-2xl font-bold text-ink">
                    {activeCert.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveCert(null)}
                  aria-label="Close certificate preview"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-hairline bg-surface text-muted hover:text-ink"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-5 rounded-xl border border-hairline bg-surface p-5 sm:mt-6 sm:p-7 text-center">
                <p className="font-mono text-[11px] tracking-[0.2em] text-muted">
                  CERTIFICATE OF COMPLETION
                </p>
                <p className="mt-3 font-display text-2xl font-bold text-ink">{profile.fullName}</p>
                <p className="mt-2 text-sm text-muted">has completed</p>
                <p className="mt-1 font-display text-lg font-semibold text-ink">
                  {activeCert.title}
                </p>
                <p className="mt-1 text-xs text-muted">Issued by {activeCert.issuer}</p>
                <div className="mx-auto mt-5 h-px w-28 bg-hairline" />
                <p className="mt-4 font-mono text-xs text-muted">
                  {activeCert.skillsCovered.join(' · ')}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
