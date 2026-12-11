"use client";

/**
 * Cue Foundations · Stacked Deck Scroll Reveal
 * ────────────────────────────────────────────
 * A pinned scroll sequence where staggered cards stack, then fly out one by one
 * to reveal an editorial case-study deck.
 *
 * Dependencies: gsap, gsap/ScrollTrigger, lucide-react (lenis optional)
 */

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { ArrowDown, ArrowRight, ArrowUp } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export type Tone = "1" | "2" | "3" | "4" | "5";

export interface StackCard {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  cta: string;
  href?: string;
  image: string;
  imageAlt: string;
  tone: Tone;
}

export const DEFAULT_CARDS: StackCard[] = [
  {
    id: "fable",
    eyebrow: "01 · Identity & Web",
    title: "Fable",
    body: "A quiet editorial house for independent non-fiction. Brand architecture, print typography and a reading-first commerce site.",
    cta: "Read case study",
    href: "#projects",
    image:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Abstract sculptural glass composition",
    tone: "1",
  },
  {
    id: "contour",
    eyebrow: "02 · Product Design",
    title: "Contour",
    body: "Spatial audio software shaped around tactile clarity. Hardware-inspired controls, real-time metering and a modular design system.",
    cta: "Read case study",
    href: "#projects",
    image:
      "https://images.unsplash.com/photo-1557672172-298e090bd0f1?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Minimalist studio lighting geometry",
    tone: "2",
  },
  {
    id: "meridian",
    eyebrow: "03 · Spatial Systems",
    title: "Meridian",
    body: "Wayfinding and architectural typography for a coastal research institute. High-contrast signage engineered for clarity at distance.",
    cta: "Read case study",
    href: "#projects",
    image:
      "https://images.unsplash.com/photo-1507608616759-54f48f0af0ee?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Architectural concrete light and shadow",
    tone: "3",
  },
  {
    id: "solstice",
    eyebrow: "04 · Interactive Film",
    title: "Solstice",
    body: "A scroll-choreographed documentary archive pairing archival field recordings with kinetic editorial layouts.",
    cta: "Read case study",
    href: "#projects",
    image:
      "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Deep atmospheric water texture",
    tone: "4",
  },
  {
    id: "atelier",
    eyebrow: "05 · Engineering Craft",
    title: "Atelier",
    body: "A bespoke digital flagship built with deterministic state transitions, fluid typography and sub-second page delivery.",
    cta: "Read case study",
    href: "#projects",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Modernist monochrome architectural facade",
    tone: "5",
  },
];

export interface StackScrollProps {
  cards?: StackCard[];
  /** Show full-height intro/outro scroll hint bands (useful for standalone demos; disable when embedded) */
  showHints?: boolean;
  /** Optional standalone Lenis smooth scroll; keep false when host app already manages Lenis */
  enableStandaloneLenis?: boolean;
  /** Visual surface theme for the outer pinned stage */
  theme?: "dark" | "light";
  /** Optional click handler for card CTA buttons */
  onCardAction?: (card: StackCard) => void;
  /** Optional extra class name on the outer wrapper */
  className?: string;
}

const FALLBACK_CARD_SVG = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000"><rect width="800" height="1000" fill="#141418"/><circle cx="400" cy="460" r="180" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="1.5"/><line x1="160" y1="740" x2="640" y2="740" stroke="rgba(255,255,255,0.18)" stroke-width="1"/></svg>`,
)}`;

const PEEK = 42;
const SCALE_STEP = 0.045;

export function StackScroll({
  cards = DEFAULT_CARDS,
  showHints = true,
  enableStandaloneLenis = false,
  theme = "dark",
  onCardAction,
  className = "",
}: StackScrollProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const stackRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const stackEl = stackRef.current;
    if (!root || !stackEl || cards.length === 0) return;

    const mm = gsap.matchMedia(root);

    mm.add(
      {
        isDesktop: "(min-width: 821px)",
        isMobile: "(max-width: 820px)",
        reduceMotion: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { isMobile, reduceMotion } = context.conditions ?? {};
        const cardEls = gsap.utils.toArray<HTMLElement>(".ss-card", stackEl);
        const N = cardEls.length;
        if (N === 0) return;

        if (reduceMotion) {
          cardEls.forEach((el) => {
            gsap.set(el, { clearProps: "all" });
          });
          return;
        }

        let lenis: Lenis | null = null;
        let rafId = 0;

        if (enableStandaloneLenis && !isMobile) {
          lenis = new Lenis({
            duration: 1.0,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true,
          });
          lenis.on("scroll", ScrollTrigger.update);
          const raf = (time: number) => {
            lenis?.raf(time);
            rafId = requestAnimationFrame(raf);
          };
          rafId = requestAnimationFrame(raf);
        }

        const peek = isMobile ? 20 : PEEK;
        const scaleStep = isMobile ? 0.036 : SCALE_STEP;
        const topOffset = (N - 1) * peek * 0.42;

        cardEls.forEach((el, i) => {
          gsap.set(el, {
            zIndex: N - i,
            yPercent: -50,
            xPercent: -50,
            y: i === 0 ? -topOffset : window.innerHeight * 1.1,
            scale: 1 - i * scaleStep,
            rotation: 0,
            transformOrigin: "center center",
            force3D: true,
          });
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: stackEl,
            start: "top top",
            end: () => `+=${Math.max(1, N - 1) * (isMobile ? 0.48 : 0.56) * window.innerHeight}`,
            pin: true,
            scrub: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        for (let i = 1; i < N; i++) {
          tl.to(
            cardEls[i],
            {
              y: -topOffset + i * (peek * 0.85),
              duration: 0.55,
              ease: "power2.out",
            },
            (i - 1) * 0.35,
          );
        }

        const flyStart = Math.max(0.55, (N - 1) * 0.35 + 0.4);

        for (let k = 0; k < N - 1; k++) {
          const stepTime = flyStart + k * 0.85;

          tl.to(
            cardEls[k],
            {
              y: () => -window.innerHeight * 1.15,
              x: () => -window.innerWidth * (isMobile ? 0.1 : 0.12),
              rotation: isMobile ? -12 : -16,
              opacity: 0.15,
              duration: 0.75,
              ease: "power2.inOut",
            },
            stepTime,
          );

          for (let j = k + 1; j < N; j++) {
            const depth = j - (k + 1);
            tl.to(
              cardEls[j],
              {
                y: -topOffset + depth * (peek * 0.85),
                scale: 1 - depth * scaleStep,
                duration: 0.75,
                ease: "power2.inOut",
              },
              stepTime,
            );
          }
        }

        return () => {
          if (rafId) cancelAnimationFrame(rafId);
          if (lenis) lenis.destroy();
        };
      },
    );

    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 160);

    return () => {
      window.clearTimeout(refreshTimer);
      mm.revert();
    };
  }, [cards, enableStandaloneLenis]);

  return (
    <div
      ref={rootRef}
      data-slot="stacked-deck-scroll-reveal"
      data-theme={theme}
      className={`ss-root ${className}`}
    >
      <style>{`
        .ss-root {
          --ss-bg: var(--bg-primary, #09090b);
          --ss-fg: var(--text-primary, #fafafa);
          --ss-muted: var(--text-secondary, #a1a1aa);
          --ss-border: var(--border-subtle, rgba(255, 255, 255, 0.1));
          position: relative;
          width: 100%;
          background: var(--ss-bg);
          color: var(--ss-fg);
        }

        .ss-root[data-theme="light"] {
          --ss-bg: #fafafa;
          --ss-fg: #09090b;
          --ss-muted: #52525b;
          --ss-border: rgba(9, 9, 11, 0.1);
        }

        .ss-root[data-theme="dark"] {
          --ss-bg: #09090b;
          --ss-fg: #fafafa;
          --ss-muted: #a1a1aa;
          --ss-border: rgba(255, 255, 255, 0.1);
        }

        .ss-hint {
          height: 60vh;
          min-height: 360px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 12px;
          font-family: var(--font-mono, ui-monospace, monospace);
          font-size: 12px;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: var(--ss-muted);
        }

        .ss-stack {
          position: relative;
          width: 100%;
          height: 100svh;
          min-height: 540px;
          overflow: hidden;
          background: var(--ss-bg);
        }

        .ss-stage {
          position: relative;
          width: 100%;
          height: 100%;
        }

        .ss-card {
          position: absolute;
          top: calc(50% + 26px);
          left: 50%;
          width: min(92vw, 1020px);
          height: min(62svh, 470px);
          min-height: 330px;
          border-radius: 24px;
          overflow: hidden;
          display: grid;
          grid-template-columns: 1.08fr 0.92fr;
          box-shadow:
            0 24px 60px -18px rgba(0, 0, 0, 0.4),
            0 2px 10px rgba(0, 0, 0, 0.1);
          border: 1px solid rgba(9, 9, 11, 0.1);
          will-change: transform, opacity;
        }

        /* Signature Selected Work matte color system */
        .ss-card[data-tone="1"] {
          background: #80b3ad;
          color: #09090b;
          border-color: rgba(9, 9, 11, 0.12);
          --ss-card-eyebrow: rgba(9, 9, 11, 0.72);
          --ss-card-muted: rgba(9, 9, 11, 0.78);
          --ss-pill-bg: #09090b;
          --ss-pill-fg: #fafafa;
        }
        .ss-card[data-tone="2"] {
          background: #f48c68;
          color: #09090b;
          border-color: rgba(9, 9, 11, 0.12);
          --ss-card-eyebrow: rgba(9, 9, 11, 0.72);
          --ss-card-muted: rgba(9, 9, 11, 0.78);
          --ss-pill-bg: #09090b;
          --ss-pill-fg: #fafafa;
        }
        .ss-card[data-tone="3"] {
          background: #3c9bf2;
          color: #09090b;
          border-color: rgba(9, 9, 11, 0.12);
          --ss-card-eyebrow: rgba(9, 9, 11, 0.74);
          --ss-card-muted: rgba(9, 9, 11, 0.8);
          --ss-pill-bg: #09090b;
          --ss-pill-fg: #fafafa;
        }
        .ss-card[data-tone="4"] {
          background: #7a60f9;
          color: #ffffff;
          border-color: rgba(255, 255, 255, 0.16);
          --ss-card-eyebrow: rgba(255, 255, 255, 0.85);
          --ss-card-muted: rgba(255, 255, 255, 0.86);
          --ss-pill-bg: #ffffff;
          --ss-pill-fg: #09090b;
        }
        .ss-card[data-tone="5"] {
          background: #141418;
          color: #fafafa;
          border-color: rgba(255, 255, 255, 0.14);
          --ss-card-eyebrow: #f48c68;
          --ss-card-muted: #d4d4d8;
          --ss-pill-bg: #f48c68;
          --ss-pill-fg: #09090b;
        }

        .ss-copy {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: clamp(20px, 2.8vw, 40px);
          gap: 14px;
          min-height: 0;
        }

        .ss-eyebrow {
          font-family: var(--font-mono, ui-monospace, monospace);
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--ss-card-eyebrow, var(--ss-card-muted));
        }

        .ss-title {
          font-family: var(--font-display, ui-sans-serif, system-ui, sans-serif);
          font-size: clamp(20px, 2.5vw, 34px);
          font-weight: 700;
          line-height: 1.12;
          letter-spacing: -0.025em;
          margin: 8px 0 0;
        }

        .ss-body {
          font-size: clamp(13px, 1.05vw, 15px);
          line-height: 1.56;
          color: var(--ss-card-muted);
          max-width: 44ch;
          margin: 10px 0 0;
        }

        .ss-cta-row {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding-top: 12px;
          border-top: 1px solid color-mix(in srgb, currentColor 14%, transparent);
        }

        .ss-cta {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 18px;
          border-radius: 9999px;
          background: var(--ss-pill-bg);
          color: var(--ss-pill-fg);
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.01em;
          text-decoration: none;
          cursor: pointer;
          border: 0;
          transition: transform 0.22s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.2s ease;
        }

        .ss-cta:hover {
          transform: translateY(-1px);
          opacity: 0.92;
        }

        .ss-index {
          font-family: var(--font-mono, ui-monospace, monospace);
          font-size: 12px;
          letter-spacing: 0.14em;
          color: var(--ss-card-muted);
        }

        .ss-media {
          position: relative;
          width: 100%;
          height: 100%;
          overflow: hidden;
          background: #101014;
        }

        .ss-media img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .ss-card:hover .ss-media img {
          transform: scale(1.03);
        }

        @media (max-width: 820px) {
          .ss-stack {
            height: 100svh;
            min-height: 520px;
            overflow: hidden;
          }
          .ss-card {
            top: calc(50% + 22px);
            width: min(92vw, 440px);
            height: min(72svh, 480px);
            min-height: 350px;
            grid-template-columns: 1fr;
            grid-template-rows: 40% 60%;
            border-radius: 20px;
          }
          .ss-media {
            order: -1;
          }
          .ss-copy {
            padding: 16px 18px;
            gap: 10px;
            overflow: hidden;
          }
          .ss-eyebrow {
            font-size: 10px;
          }
          .ss-title {
            font-size: clamp(18px, 4.8vw, 23px);
            margin-top: 6px;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
          }
          .ss-body {
            font-size: 12.5px;
            line-height: 1.5;
            margin-top: 6px;
            display: -webkit-box;
            -webkit-line-clamp: 3;
            -webkit-box-orient: vertical;
            overflow: hidden;
          }
          .ss-cta-row {
            padding-top: 10px;
          }
          .ss-cta {
            padding: 8px 14px;
            font-size: 12px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .ss-stack {
            height: auto;
            padding: 32px 16px;
          }
          .ss-stage {
            display: flex;
            flex-direction: column;
            gap: 24px;
            align-items: center;
          }
          .ss-card {
            position: relative;
            top: auto;
            left: auto;
            height: auto;
            min-height: 0;
          }
        }
      `}</style>

      {showHints && (
        <div className="ss-hint">
          <span>Scroll to stack &amp; reveal</span>
          <ArrowDown className="h-4 w-4" aria-hidden="true" />
        </div>
      )}

      <section ref={stackRef} className="ss-stack" aria-label="Stacked case study deck">
        <div className="ss-stage">
          {cards.map((card, index) => (
            <article key={card.id} className="ss-card" data-tone={card.tone}>
              <div className="ss-copy">
                <div>
                  <p className="ss-eyebrow">{card.eyebrow}</p>
                  <h3 className="ss-title">{card.title}</h3>
                  <p className="ss-body">{card.body}</p>
                </div>

                <div className="ss-cta-row">
                  {onCardAction ? (
                    <button
                      type="button"
                      onClick={() => onCardAction(card)}
                      className="ss-cta"
                    >
                      <span>{card.cta}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  ) : (
                    <a href={card.href ?? "#projects"} className="ss-cta">
                      <span>{card.cta}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                  <span className="ss-index">
                    {String(index + 1).padStart(2, "0")} / {String(cards.length).padStart(2, "0")}
                  </span>
                </div>
              </div>

              <div className="ss-media">
                <img
                  src={card.image}
                  alt={card.imageAlt}
                  loading="lazy"
                  onError={(e) => {
                    const target = e.currentTarget;
                    if (target.src !== FALLBACK_CARD_SVG) {
                      target.src = FALLBACK_CARD_SVG;
                    }
                  }}
                />
              </div>
            </article>
          ))}
        </div>
      </section>

      {showHints && (
        <div className="ss-hint">
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
          <span>End of deck</span>
        </div>
      )}
    </div>
  );
}

export default StackScroll;
