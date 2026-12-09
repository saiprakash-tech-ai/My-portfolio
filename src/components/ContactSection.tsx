import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  FileText,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../config/portfolioData';
import { submitContactMessage } from '../services/api';
import type { BackendStatus } from '../types/portfolio';
import { MagneticButton } from './MagneticButton';

interface ContactSectionProps {
  backendStatus: BackendStatus;
  onOpenResume: () => void;
  prefilledSubject?: string;
  prefillNonce?: number;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactSection({
  backendStatus,
  onOpenResume,
  prefilledSubject,
  prefillNonce,
}: ContactSectionProps) {
  const { profile } = PORTFOLIO_CONFIG;
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState(prefilledSubject ?? '');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitFeedback, setSubmitFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const [lastSubmittedAt, setLastSubmittedAt] = useState<number>(0);

  useEffect(() => {
    if (prefilledSubject) {
      setSubject(prefilledSubject);
      setErrors((prev) => ({ ...prev, subject: undefined }));
    }
  }, [prefilledSubject, prefillNonce]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!EMAIL_RE.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (subject.trim().length < 3) {
      next.subject = 'Please provide a brief subject (at least 3 characters).';
    }
    if (message.trim().length < 12) {
      next.message = 'Please write a message of at least 12 characters.';
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitFeedback(null);

    if (honeypot.trim().length > 0) {
      setSubmitFeedback({
        type: 'success',
        text: 'Thank you for reaching out.',
      });
      return;
    }

    if (Date.now() - lastSubmittedAt < 10_000) {
      setSubmitFeedback({
        type: 'error',
        text: 'Please wait a few seconds before sending another message.',
      });
      return;
    }

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    try {
      const result = await submitContactMessage(
        { fullName, email, subject, message, honeypot },
        backendStatus.mode,
      );
      setLastSubmittedAt(Date.now());
      setSubmitFeedback({ type: 'success', text: result.message });
      setFullName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch (err) {
      setSubmitFeedback({
        type: 'error',
        text:
          err instanceof Error
            ? err.message
            : 'Unable to submit your message right now. Please try again later.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="section-perf relative border-t border-hairline py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Editorial Contact Panel (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div>
              <p className="font-mono text-xs tracking-wider text-work-coral">05. Contact</p>
              <h2
                id="contact-heading"
                className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.08] tracking-tight text-ink"
              >
                Let&apos;s Build Something Impactful
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-muted">
                Open to custom freelancing projects, backend architecture discussions, applied AI
                collaborations, and academic research exchange.
              </p>
            </div>

            <div className="divide-y divide-hairline border-y border-hairline text-sm">
              <div className="flex items-center justify-between gap-4 py-4">
                <span className="inline-flex items-center gap-2.5 text-muted">
                  <Linkedin className="h-4 w-4 text-work-blue" aria-hidden="true" />
                  <span>LinkedIn</span>
                </span>
                {profile.links.linkedin ? (
                  <a
                    href={profile.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-work-blue transition-opacity hover:opacity-80"
                  >
                    Open Profile
                  </a>
                ) : (
                  <span className="font-mono text-xs text-muted">Available on request</span>
                )}
              </div>

              <div className="flex items-center justify-between gap-4 py-4">
                <span className="inline-flex items-center gap-2.5 text-muted">
                  <Github className="h-4 w-4 text-work-indigo" aria-hidden="true" />
                  <span>GitHub</span>
                </span>
                {profile.links.github ? (
                  <a
                    href={profile.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-work-indigo transition-opacity hover:opacity-80"
                  >
                    View Repositories
                  </a>
                ) : (
                  <span className="font-mono text-xs text-muted">Available on request</span>
                )}
              </div>

              <div className="flex items-center justify-between gap-4 py-4">
                <span className="inline-flex items-center gap-2.5 text-muted">
                  <Mail className="h-4 w-4 text-work-coral" aria-hidden="true" />
                  <span>Direct Email</span>
                </span>
                {profile.links.email ? (
                  <a
                    href={`mailto:${profile.links.email}`}
                    className="font-medium text-work-coral transition-opacity hover:opacity-80"
                  >
                    {profile.links.email}
                  </a>
                ) : (
                  <span className="font-mono text-xs text-muted">Use inquiry form</span>
                )}
              </div>

              <div className="py-4">
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-work-teal transition-opacity hover:opacity-80"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>Open Structured Resume Preview</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Clean Contact Form (7 cols — Zero System Telemetry Banners) */}
          <div className="surface-card lg:col-span-7 rounded-2xl p-6 sm:p-8">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Leave this field blank</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-ink">
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    name="fullName"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errors.fullName) setErrors((p) => ({ ...p, fullName: undefined }));
                    }}
                    aria-invalid={!!errors.fullName}
                    aria-describedby={errors.fullName ? 'contact-name-error' : undefined}
                    placeholder="Your name"
                    className="mt-2 w-full rounded-xl border border-hairline bg-canvas px-4 py-3 text-sm text-ink placeholder:text-muted/60 transition-colors focus:border-work-teal focus:outline-none"
                  />
                  {errors.fullName && (
                    <p id="contact-name-error" className="mt-1.5 text-xs text-work-coral">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-ink">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                    }}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-xl border border-hairline bg-canvas px-4 py-3 text-sm text-ink placeholder:text-muted/60 transition-colors focus:border-work-teal focus:outline-none"
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1.5 text-xs text-work-coral">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-xs font-medium text-ink">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => {
                    setSubject(e.target.value);
                    if (errors.subject) setErrors((p) => ({ ...p, subject: undefined }));
                  }}
                  aria-invalid={!!errors.subject}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  placeholder="Custom freelancing project, backend engineering, or research"
                  className="mt-2 w-full rounded-xl border border-hairline bg-canvas px-4 py-3 text-sm text-ink placeholder:text-muted/60 transition-colors focus:border-work-teal focus:outline-none"
                />
                {errors.subject && (
                  <p id="contact-subject-error" className="mt-1.5 text-xs text-work-coral">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-ink">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) setErrors((p) => ({ ...p, message: undefined }));
                  }}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  placeholder="Share your project scope, timeline, or question..."
                  className="mt-2 w-full resize-y rounded-xl border border-hairline bg-canvas px-4 py-3 text-sm text-ink placeholder:text-muted/60 transition-colors focus:border-work-teal focus:outline-none"
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1.5 text-xs text-work-coral">
                    {errors.message}
                  </p>
                )}
              </div>

              {submitFeedback && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`flex items-start gap-2.5 rounded-xl border p-4 text-xs sm:text-sm text-ink ${
                    submitFeedback.type === 'success'
                      ? 'border-work-teal/45 bg-work-teal/10'
                      : 'border-work-coral/45 bg-work-coral/10'
                  }`}
                >
                  {submitFeedback.type === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-work-teal" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-work-coral" />
                  )}
                  <p>{submitFeedback.text}</p>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-end pt-1">
                <MagneticButton
                  type="submit"
                  disabled={submitting}
                  className="btn-primary-sheen min-h-[48px] rounded-xl px-6 py-3 text-sm font-semibold disabled:opacity-60"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{submitting ? 'Sending...' : 'Send Message'}</span>
                </MagneticButton>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
