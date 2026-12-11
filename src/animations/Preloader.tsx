import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { EASE_EXPO_OUT } from './gsapAnimations';

const SESSION_KEY = 'sp-portfolio-preloader-seen';

function hasSeenPreloaderThisSession(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.sessionStorage.getItem(SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

interface PreloaderProps {
  reducedMotion: boolean;
  onComplete: () => void;
}

/**
 * Once-per-session preloader with an animated 00 -> 100 counter,
 * masked name reveal, and smooth upward curtain wipe into the Hero.
 * Wrapped in gsap.context() for React 19 StrictMode safety and bypassed
 * immediately when `prefers-reduced-motion` is enabled or already seen this session.
 */
export const Preloader: React.FC<PreloaderProps> = ({ reducedMotion, onComplete }) => {
  const skipOnMount = reducedMotion || hasSeenPreloaderThisSession();
  const [done, setDone] = useState(skipOnMount);
  const [percent, setPercent] = useState(skipOnMount ? 100 : 0);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const nameMaskRef = useRef<HTMLSpanElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (skipOnMount) {
      onComplete();
      return;
    }

    const root = rootRef.current;
    if (!root) {
      onComplete();
      return;
    }

    const ctx = gsap.context(() => {
      const counter = { value: 0 };
      const tl = gsap.timeline({
        onComplete: () => {
          try {
            window.sessionStorage.setItem(SESSION_KEY, '1');
          } catch {
            // Ignore storage restrictions inside sandboxed iframes
          }
          setDone(true);
          onComplete();
        },
      });

      tl.fromTo(
        contentRef.current,
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.42, ease: EASE_EXPO_OUT }
      )
        .fromTo(
          nameMaskRef.current,
          { yPercent: 100, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.52, ease: EASE_EXPO_OUT },
          '-=0.28'
        )
        .to(
          counter,
          {
            value: 100,
            duration: 0.85,
            ease: 'power3.inOut',
            onUpdate: () => {
              setPercent(Math.round(counter.value));
            },
          },
          '-=0.35'
        )
        .to(
          barRef.current,
          {
            scaleX: 1,
            duration: 0.85,
            ease: 'power3.inOut',
          },
          '<'
        )
        .to(
          contentRef.current,
          {
            y: -16,
            opacity: 0,
            duration: 0.28,
            ease: 'power2.in',
          },
          '+=0.08'
        )
        .call(() => {
          // Trigger hero masked reveal right as the curtain starts wiping upward
          onComplete();
        })
        .to(
          root,
          {
            yPercent: -100,
            duration: 0.62,
            ease: 'expo.inOut',
          },
          '-=0.06'
        );
    }, root);

    return () => {
      ctx.revert();
    };
  }, [skipOnMount, onComplete]);

  if (done) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FAFAFA] text-[#09090B] select-none pointer-events-auto will-change-transform"
    >
      <div
        ref={contentRef}
        className="w-full max-w-xs sm:max-w-sm px-6 flex flex-col items-center text-center will-change-transform"
      >
        {/* Monogram + Masked Name Reveal */}
        <div className="mb-5 flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#2F6F68] via-[#1B6EC2] to-[#5B3EE0] p-[1.5px] shadow-[0_12px_32px_rgba(27,110,194,0.16)]">
            <div className="w-full h-full rounded-[14px] bg-white flex items-center justify-center font-mono text-sm font-bold tracking-wider text-[#09090B]">
              SP
            </div>
          </div>
          <div className="text-left">
            <div className="overflow-hidden">
              <span
                ref={nameMaskRef}
                className="block text-sm font-semibold tracking-tight text-[#09090B] will-change-transform"
              >
                Ch. Sai Prakash
              </span>
            </div>
            <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#2F6F68]">
              AI &amp; ML Portfolio
            </p>
          </div>
        </div>

        {/* Counter Readout */}
        <div className="w-full flex items-baseline justify-between mb-2.5 font-mono">
          <span className="text-[10px] uppercase tracking-[0.22em] text-zinc-500">
            Loading Experience
          </span>
          <span className="text-2xl sm:text-3xl font-bold tabular-nums tracking-tight text-[#09090B]">
            {String(percent).padStart(2, '0')}
            <span className="text-xs text-[#2F6F68] ml-0.5">%</span>
          </span>
        </div>

        {/* Selected Work Palette Progress Bar (transform-only scaleX) */}
        <div className="w-full h-[2px] bg-black/10 rounded-full overflow-hidden">
          <div
            ref={barRef}
            className="w-full h-full origin-left bg-gradient-to-r from-[#2F6F68] via-[#1B6EC2] via-60% to-[#C2532B] will-change-transform"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>
      </div>
    </div>
  );
};
