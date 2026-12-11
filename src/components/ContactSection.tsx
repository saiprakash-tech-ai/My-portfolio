import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  FileText,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { MOTION_EXPO_OUT } from '../animations/gsapAnimations';
import { KeywordHighlight } from '../animations/MotionPrimitives';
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

interface FloatingInputProps {
  id: string;
  name: string;
  label: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  multiline?: boolean;
  rows?: number;
}

/**
 * Floating-label form control with Selected Work teal focus glow and smooth elevation.
 */
function FloatingInput({
  id,
  name,
  label,
  type = 'text',
  value,
  onChange,
  error,
  multiline = false,
  rows = 5,
}: FloatingInputProps) {
  const [focused, setFocused] = useState(false);
  const floated = focused || value.trim().length > 0;

  const sharedClasses = `contact-input-glow peer w-full rounded-xl border bg-canvas px-4 pt-5 pb-2.5 text-sm text-ink placeholder-transparent focus:outline-none ${
    error ? 'border-work-coral/70' : 'border-hairline'
  }`;

  return (
    <div className="relative">
      {multiline ? (
        <textarea
          id={id}
          name={name}
          rows={rows}
          required
          value={value}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          placeholder={label}
          className={`${sharedClasses} resize-y`}
        />
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          required
          value={value}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          placeholder={label}
          className={sharedClasses}
        />
      )}

      <label
        htmlFor={id}
        className={`pointer-events-none absolute left-3.5 transition-all duration-200 ease-[cubic-bezier(0.19,1,0.22,1)] ${
          floated
            ? '-top-2.5 bg-canvas px-1.5 font-mono text-[11px] font-medium tracking-wide'
            : multiline
              ? 'top-3.5 text-sm text-muted/80'
              : 'top-3.5 text-sm text-muted/80'
        } ${
          error
            ? 'text-work-coral'
            : focused
              ? 'text-work-teal'
              : floated
                ? 'text-muted'
                : 'text-muted/80'
        }`}
      >
        {label}
      </label>

      {error && (
        <motion.p
          id={`${id}-error`}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: MOTION_EXPO_OUT }}
          className="mt-1.5 text-xs text-work-coral"
        >
          {error}
        </motion.p>
      )}
    </div>
  );
}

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
      className="relative border-t border-hairline py-16 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Editorial Contact Panel (5 cols) */}
          <div
            data-anim="reveal-section"
            className="lg:col-span-5 flex flex-col justify-between gap-8"
          >
            <div>
              <p className="font-mono text-xs tracking-wider text-work-coral">05. Contact</p>
              <h2
                id="contact-heading"
                className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.08] tracking-tight text-ink"
              >
                Let&apos;s Build Something{' '}
                <KeywordHighlight tone="coral" variant="underline">
                  Impactful
                </KeywordHighlight>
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
                <span className="inline-flex shrink-0 items-center gap-2.5 text-muted">
                  <Mail className="h-4 w-4 text-work-coral" aria-hidden="true" />
                  <span>Direct Email</span>
                </span>
                {profile.links.email ? (
                  <a
                    href={`mailto:${profile.links.email}`}
                    className="min-w-0 break-all text-right font-medium text-work-coral transition-opacity hover:opacity-80"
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

          {/* Right Clean Contact Form (7 cols — Floating Labels, Focus Glow & Animated Success) */}
          <div
            data-anim="reveal-section"
            className="surface-card lg:col-span-7 rounded-2xl p-5 sm:p-8"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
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

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <FloatingInput
                  id="contact-name"
                  name="fullName"
                  label="Full Name"
                  value={fullName}
                  onChange={(val) => {
                    setFullName(val);
                    if (errors.fullName) setErrors((p) => ({ ...p, fullName: undefined }));
                  }}
                  error={errors.fullName}
                />

                <FloatingInput
                  id="contact-email"
                  name="email"
                  label="Email Address"
                  type="email"
                  value={email}
                  onChange={(val) => {
                    setEmail(val);
                    if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                  }}
                  error={errors.email}
                />
              </div>

              <FloatingInput
                id="contact-subject"
                name="subject"
                label="Subject"
                value={subject}
                onChange={(val) => {
                  setSubject(val);
                  if (errors.subject) setErrors((p) => ({ ...p, subject: undefined }));
                }}
                error={errors.subject}
              />

              <FloatingInput
                id="contact-message"
                name="message"
                label="Message"
                multiline
                rows={5}
                value={message}
                onChange={(val) => {
                  setMessage(val);
                  if (errors.message) setErrors((p) => ({ ...p, message: undefined }));
                }}
                error={errors.message}
              />

              <AnimatePresence mode="wait">
                {submitFeedback && (
                  <motion.div
                    key={submitFeedback.type + submitFeedback.text}
                    role="status"
                    aria-live="polite"
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.98 }}
                    transition={{ duration: 0.35, ease: MOTION_EXPO_OUT }}
                    className={`flex items-start gap-3 rounded-xl border p-4 text-xs sm:text-sm text-ink ${
                      submitFeedback.type === 'success'
                        ? 'border-work-teal/55 bg-work-teal/12'
                        : 'border-work-coral/50 bg-work-coral/12'
                    }`}
                  >
                    {submitFeedback.type === 'success' ? (
                      <motion.div
                        initial={{ scale: 0.6, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ type: 'spring', stiffness: 380, damping: 20 }}
                        className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#80b3ad]/20 text-work-teal"
                      >
                        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
                          <motion.path
                            d="M5 13l4 4L19 7"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 0.48, delay: 0.1, ease: MOTION_EXPO_OUT }}
                          />
                        </svg>
                      </motion.div>
                    ) : (
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-work-coral" />
                    )}
                    <div className="space-y-1">
                      {submitFeedback.type === 'success' && (
                        <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-work-teal">
                          Message Received
                        </p>
                      )}
                      <p>{submitFeedback.text}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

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
