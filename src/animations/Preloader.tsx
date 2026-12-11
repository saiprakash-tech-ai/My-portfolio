import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { EASE_EXPO_OUT } from './gsapAnimations';

interface PreloaderProps {
  reducedMotion: boolean;
  onComplete: () => void;
}

/**
 * Clean, fast preloader with an animated numeric counter (00 -> 100),
 * monogram logo reveal, Selected Work 4-tone hairline bar, and upward curtain exit.
 * Instantly bypassed when `prefers-reduced-motion` is enabled.
 */
export const Preloader: React.FC<PreloaderProps> = ({ reducedMotion, onComplete }) => {
  const [done, setDone] = useState(reducedMotion);
  const [percent, setPercent] = useState(reducedMotion ? 100 : 0);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (reducedMotion) {
      onComplete();
      return;
    }

    const counter = { value: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        setDone(true);
        onComplete();
      },
    });

    tl.fromTo(
      contentRef.current,
      { y: 18, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.42, ease: EASE_EXPO_OUT }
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
        '-=0.2'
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
          duration: 0.3,
          ease: 'power2.in',
        },
        '+=0.08'
      )
      .to(
        overlayRef.current,
        {
          yPercent: -100,
          duration: 0.62,
          ease: 'expo.inOut',
        },
        '-=0.14'
      );

    return () => {
      tl.kill();
    };
  }, [reducedMotion, onComplete]);

  if (done) return null;

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FAFAFA] text-[#09090B] select-none pointer-events-auto"
    >
      <div
        ref={contentRef}
        className="w-full max-w-xs sm:max-w-sm px-6 flex flex-col items-center text-center"
      >
        {/* Monogram Badge */}
        <div className="mb-5 flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#2F6F68] via-[#1B6EC2] to-[#5B3EE0] p-[1.5px] shadow-[0_12px_32px_rgba(27,110,194,0.16)]">
            <div className="w-full h-full rounded-[14px] bg-white flex items-center justify-center font-mono text-sm font-bold tracking-wider text-[#09090B]">
              SP
            </div>
          </div>
          <div className="text-left">
            <p className="text-sm font-semibold tracking-tight text-[#09090B]">
              Ch. Sai Prakash
            </p>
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

        {/* Selected Work Palette Progress Bar */}
        <div className="w-full h-[2px] bg-black/10 rounded-full overflow-hidden">
          <div
            ref={barRef}
            className="w-full h-full origin-left bg-gradient-to-r from-[#2F6F68] via-[#1B6EC2] via-60% to-[#C2532B]"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>
      </div>
    </div>
  );
};
