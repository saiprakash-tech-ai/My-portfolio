import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Bot, MessageSquare, RotateCcw, Send, X } from 'lucide-react';
import { MOTION_EXPO_OUT } from '../animations/gsapAnimations';
import { PORTFOLIO_CONFIG } from '../config/portfolioData';
import { usePrefersReducedMotion } from '../hooks/usePortfolioHooks';
import { streamAssistantReply } from '../services/api';
import type { BackendStatus, ChatMessage } from '../types/portfolio';

const TYPING_DOT_COLORS = ['#2F6F68', '#1B6EC2', '#C2532B'] as const;

function TypingIndicator({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <span className="inline-flex items-center gap-1.5 py-0.5" aria-label="Ask Sai Prakash AI is typing">
      {TYPING_DOT_COLORS.map((color, idx) => (
        <motion.span
          key={color}
          className="h-1.5 w-1.5 rounded-full will-change-transform"
          style={{ backgroundColor: color }}
          animate={
            reducedMotion
              ? { opacity: 0.8 }
              : { y: [0, -4, 0], opacity: [0.45, 1, 0.45] }
          }
          transition={{
            duration: 0.72,
            repeat: Infinity,
            delay: idx * 0.14,
            ease: 'easeInOut',
          }}
        />
      ))}
    </span>
  );
}

interface AskSaiPrakashAssistantProps {
  backendStatus: BackendStatus;
}

const INITIAL_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  content:
    "Hello! I'm Ask Sai Prakash AI, an automated portfolio assistant grounded strictly in Ch. Sai Prakash's verified portfolio details. Ask me about his custom freelancing services, TCS Java backend experience, technical skills, AI/ML projects, ongoing M.Tech research, or certifications.",
  timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
};

export function AskSaiPrakashAssistant({ backendStatus }: AskSaiPrakashAssistantProps) {
  const reducedMotion = usePrefersReducedMotion();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const scrollEndRef = useRef<HTMLDivElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const lastSentRef = useRef<number>(0);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isStreaming]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isStreaming) return;

    if (Date.now() - lastSentRef.current < 1200) {
      setErrorMsg('Please pause briefly before sending another question.');
      return;
    }

    setErrorMsg(null);
    setInput('');
    lastSentRef.current = Date.now();

    const nowLabel = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: trimmed,
      timestamp: nowLabel,
    };

    const assistantId = `assistant-${Date.now() + 1}`;
    const placeholderAssistant: ChatMessage = {
      id: assistantId,
      role: 'assistant',
      content: '',
      timestamp: nowLabel,
      mode: backendStatus.mode,
    };

    const nextHistory = [...messages, userMsg].map((m) => ({
      role: m.role,
      content: m.content,
    }));

    setMessages((prev) => [...prev, userMsg, placeholderAssistant]);
    setIsStreaming(true);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      await streamAssistantReply({
        message: trimmed,
        history: nextHistory,
        mode: backendStatus.mode,
        signal: controller.signal,
        onChunk: (chunk) => {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantId ? { ...m, content: m.content + chunk } : m,
            ),
          );
        },
      });
    } catch (err) {
      if ((err as Error).name !== 'AbortError') {
        const errText =
          err instanceof Error
            ? err.message
            : 'Unable to reach the assistant right now. Please try again.';
        setErrorMsg(errText);
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId
              ? {
                  ...m,
                  content:
                    m.content ||
                    'I ran into an issue answering that request. Please try again in a moment.',
                }
              : m,
          ),
        );
      }
    } finally {
      setIsStreaming(false);
      abortRef.current = null;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const resetChat = () => {
    abortRef.current?.abort();
    setIsStreaming(false);
    setErrorMsg(null);
    setMessages([INITIAL_MESSAGE]);
  };

  return (
    <div className="fixed bottom-3 right-3 z-40 sm:bottom-5 sm:right-5">
      <AnimatePresence>
        {open && (
          <motion.section
            role="dialog"
            aria-label="Ask Sai Prakash AI portfolio assistant"
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.24, ease: MOTION_EXPO_OUT }}
            className="mb-3 flex h-[min(500px,calc(100svh-96px))] w-[min(400px,calc(100vw-24px))] flex-col overflow-hidden rounded-2xl border border-hairline bg-canvas shadow-[0_24px_60px_rgba(9,9,11,0.16)]"
          >
            {/* Assistant Header */}
            <div className="flex items-center justify-between gap-3 border-b border-hairline bg-surface px-4 py-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
                  <Bot className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h2 className="font-display text-sm font-semibold text-ink truncate">
                    Ask Sai Prakash AI
                  </h2>
                  <p className="font-mono text-[11px] text-muted truncate">
                    Portfolio Knowledge Assistant
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={resetChat}
                  aria-label="Clear conversation"
                  title="Clear conversation"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted transition-colors hover:bg-canvas/70 hover:text-ink"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close Ask Sai Prakash AI"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted transition-colors hover:bg-canvas/70 hover:text-ink"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Message History */}
            <div
              role="log"
              aria-live="polite"
              className="flex-1 space-y-3.5 overflow-y-auto px-4 py-4"
            >
              {messages.map((msg, idx) => {
                const isUser = msg.role === 'user';
                const isLatestAssistant = !isUser && idx === messages.length - 1;
                const waitingForTokens = isLatestAssistant && isStreaming && !msg.content;

                return (
                  <motion.div
                    key={msg.id}
                    initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.28, ease: MOTION_EXPO_OUT }}
                    className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`max-w-[88%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed ${
                        isUser
                          ? 'bg-primary text-primary-foreground font-medium shadow-md'
                          : 'border border-hairline bg-surface text-ink'
                      }`}
                    >
                      {waitingForTokens ? (
                        <TypingIndicator reducedMotion={reducedMotion} />
                      ) : (
                        <>
                          {msg.content}
                          {isLatestAssistant && isStreaming && (
                            <motion.span
                              aria-hidden="true"
                              animate={reducedMotion ? undefined : { opacity: [0.2, 1, 0.2] }}
                              transition={{ duration: 0.85, repeat: Infinity, ease: 'easeInOut' }}
                              className="ml-1 inline-block h-3.5 w-[2px] translate-y-[2px] rounded-full bg-work-teal"
                            />
                          )}
                        </>
                      )}
                    </div>
                    <span className="mt-1 px-1 font-mono text-[10px] text-muted tabular-nums">
                      {isUser ? 'You' : 'Ask Sai Prakash AI'} · {msg.timestamp}
                    </span>
                  </motion.div>
                );
              })}

              {isStreaming && (
                <div className="flex items-center gap-2 px-2 text-xs text-muted">
                  <TypingIndicator reducedMotion={reducedMotion} />
                  <span className="font-mono text-[11px]">Ask Sai Prakash AI is responding...</span>
                </div>
              )}

              {errorMsg && (
                <p
                  role="alert"
                  className="rounded-xl border border-work-coral/45 bg-work-coral/10 px-3 py-2 text-xs text-ink"
                >
                  {errorMsg}
                </p>
              )}

              <div ref={scrollEndRef} />
            </div>

            {/* Suggested Questions */}
            {messages.length <= 2 && (
              <div className="border-t border-hairline bg-surface/55 px-4 py-2.5">
                <p className="mb-2 font-mono text-[10px] text-muted">Suggested questions</p>
                <div className="flex flex-wrap gap-1.5">
                  {PORTFOLIO_CONFIG.suggestedAssistantQuestions.map((question) => (
                    <button
                      key={question}
                      type="button"
                      disabled={isStreaming}
                      onClick={() => void sendMessage(question)}
                      className="rounded-lg border border-hairline bg-canvas/85 px-2.5 py-1.5 text-left text-[11px] text-ink/90 transition-colors hover:border-work-teal hover:text-ink disabled:opacity-50"
                    >
                      {question}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Prompt Input */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-hairline bg-surface p-3"
            >
              <label htmlFor="assistant-prompt-input" className="sr-only">
                Ask a question about Ch. Sai Prakash
              </label>
              <input
                id="assistant-prompt-input"
                type="text"
                maxLength={400}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about freelancing, skills, or research..."
                disabled={isStreaming}
                className="flex-1 rounded-xl border border-hairline bg-canvas px-3.5 py-2.5 text-xs sm:text-sm text-ink placeholder:text-muted/65 focus:border-work-teal focus:outline-none disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={isStreaming || !input.trim()}
                aria-label="Send question"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-45"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Elevated Floating Launcher */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? 'Close Ask Sai Prakash AI assistant' : 'Open Ask Sai Prakash AI assistant'}
        className="ml-auto flex min-h-[40px] items-center gap-2 rounded-xl border border-hairline bg-surface px-3 py-1.5 text-xs font-semibold text-ink shadow-[0_12px_28px_rgba(9,9,11,0.14)] transition-colors duration-200 hover:border-work-teal/70 sm:min-h-[46px] sm:gap-2.5 sm:rounded-2xl sm:px-4 sm:py-2.5 sm:text-sm"
      >
        <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-primary text-primary-foreground sm:h-7 sm:w-7">
          {open ? <X className="h-3.5 w-3.5 sm:h-4 sm:w-4" /> : <MessageSquare className="h-3.5 w-3.5 sm:h-4 sm:w-4" />}
        </span>
        <span className="whitespace-nowrap sm:hidden">Ask AI</span>
        <span className="hidden whitespace-nowrap sm:inline">Ask Sai Prakash AI</span>
      </button>
    </div>
  );
}
