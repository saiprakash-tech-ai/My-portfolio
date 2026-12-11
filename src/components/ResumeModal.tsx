import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Download, Printer, X } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../config/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const { profile, experience, skillCategories, projects, research, education, certifications } =
    PORTFOLIO_CONFIG;

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="surface-card flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-canvas"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline bg-surface/80 px-4 py-3 sm:gap-4 sm:px-6 sm:py-4">
              <div>
                <h2 id="resume-modal-title" className="font-display text-lg font-semibold text-ink">
                  Resume Preview — {profile.fullName}
                </h2>
                <p className="text-xs text-muted">
                  Generated from centralized portfolio data. Print or export cleanly as PDF.
                </p>
              </div>
              <div className="flex items-center gap-2.5">
                {profile.links.resumePdfUrl ? (
                  <a
                    href={profile.links.resumePdfUrl}
                    download
                    className="btn-primary-sheen inline-flex min-h-[40px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold whitespace-nowrap"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download PDF</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="btn-primary-sheen inline-flex min-h-[40px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold whitespace-nowrap"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    <span>Print / Save as PDF</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-hairline bg-canvas text-muted hover:border-work-teal hover:text-ink"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="overflow-y-auto p-4 sm:p-8">
              {!profile.links.resumePdfUrl && (
                <p className="mb-5 rounded-xl border border-hairline bg-surface/75 px-4 py-3 text-xs text-muted sm:mb-6">
                  Static PDF asset not uploaded yet. To enable direct static file download, place
                  your PDF in <code className="font-mono text-ink">/public/resume/</code> and set{' '}
                  <code className="font-mono text-ink">resumePdfUrl</code> in{' '}
                  <code className="font-mono text-ink">src/config/portfolioData.ts</code>.
                </p>
              )}

              <div
                id="printable-resume-sheet"
                className="space-y-6 rounded-2xl border border-hairline bg-surface p-4 sm:space-y-7 sm:p-8"
              >
                <div className="border-b border-hairline pb-5">
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink">
                    {profile.fullName}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-work-teal">
                    {profile.roleTitle} · {profile.organization}
                  </p>
                  <p className="mt-1 text-xs text-muted">{profile.educationHeadline}</p>
                </div>

                <div>
                  <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-accent-violet">
                    Professional Summary
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{profile.summary}</p>
                </div>

                <div>
                  <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-accent-violet">
                    Professional Experience
                  </h4>
                  {experience.map((exp) => (
                    <div key={exp.id} className="mt-3 space-y-2">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="text-sm font-semibold text-ink">
                          {exp.role} — {exp.organization}
                        </p>
                        <span className="font-mono text-xs text-muted">{exp.timeframeLabel}</span>
                      </div>
                      <ul className="list-disc space-y-1.5 pl-5 text-sm text-muted">
                        {exp.responsibilities.map((r) => (
                          <li key={r.id}>
                            <span className="font-medium text-ink">{r.area}:</span> {r.summary}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div>
                  <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-accent-violet">
                    Technical Skills
                  </h4>
                  <div className="mt-3 space-y-2 text-sm text-muted">
                    {skillCategories.map((cat) => (
                      <p key={cat.id}>
                        <span className="font-semibold text-ink">{cat.name}:</span>{' '}
                        {cat.skills
                          .map((s) => (s.status === 'learning' ? `${s.name} (Learning)` : s.name))
                          .join(', ')}
                      </p>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-accent-violet">
                    Selected Projects &amp; Ongoing Research
                  </h4>
                  <ul className="mt-3 space-y-2.5 text-sm text-muted">
                    {projects.map((proj) => (
                      <li key={proj.id}>
                        <span className="font-semibold text-ink">{proj.title}</span>{' '}
                        <span className="font-mono text-xs text-accent-cyan">({proj.status})</span>{' '}
                        — {proj.shortDescription}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 text-xs text-muted">
                    M.Tech Thesis (Ongoing): {research.title}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-6 border-t border-hairline pt-5 sm:grid-cols-2">
                  <div>
                    <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-accent-violet">
                      Education
                    </h4>
                    <p className="mt-2 text-sm font-medium text-ink">{education[0].degree}</p>
                    <p className="text-xs text-muted">{education[0].status}</p>
                  </div>
                  <div>
                    <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-accent-violet">
                      Certifications
                    </h4>
                    {certifications.map((c) => (
                      <div key={c.id} className="mt-2">
                        <p className="text-sm font-medium text-ink">{c.title}</p>
                        <p className="text-xs text-muted">{c.issuer}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
