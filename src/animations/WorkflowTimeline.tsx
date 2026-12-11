import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EASE_EXPO_OUT, EASE_POWER3_OUT } from './gsapAnimations';

gsap.registerPlugin(ScrollTrigger);

export interface WorkflowStepItem {
  step: string;
  title: string;
  detail: string;
}

interface WorkflowTimelineProps {
  steps: WorkflowStepItem[];
  accentColors: readonly string[];
  accentBarHex: readonly string[];
  reducedMotion: boolean;
}

/**
 * Animates the 4-step custom freelance delivery workflow along a connecting line
 * as it scrolls into view using GSAP ScrollTrigger + gsap.context().
 * Animates strictly transform (`scaleX`, `scaleY`, `scale`, `y`) and `opacity`.
 */
export const WorkflowTimeline: React.FC<WorkflowTimelineProps> = ({
  steps,
  accentColors,
  accentBarHex,
  reducedMotion,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const desktopLineRef = useRef<HTMLDivElement | null>(null);
  const mobileLineRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || reducedMotion) return;

    const ctx = gsap.context(() => {
      const nodes = gsap.utils.toArray<HTMLElement>('[data-workflow-node]', container);
      const cards = gsap.utils.toArray<HTMLElement>('[data-workflow-step]', container);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: 'top 84%',
          once: true,
        },
      });

      if (desktopLineRef.current) {
        tl.fromTo(
          desktopLineRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 1.05, ease: EASE_EXPO_OUT },
          0
        );
      }

      if (mobileLineRef.current) {
        tl.fromTo(
          mobileLineRef.current,
          { scaleY: 0 },
          { scaleY: 1, duration: 1.05, ease: EASE_EXPO_OUT },
          0
        );
      }

      if (nodes.length) {
        tl.fromTo(
          nodes,
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.45,
            stagger: 0.16,
            ease: 'back.out(1.7)',
            clearProps: 'transform,opacity',
          },
          0.08
        );
      }

      if (cards.length) {
        tl.fromTo(
          cards,
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.16,
            ease: EASE_POWER3_OUT,
            clearProps: 'transform,opacity',
          },
          0.12
        );
      }
    }, container);

    return () => {
      ctx.revert();
    };
  }, [reducedMotion, steps.length]);

  return (
    <div ref={containerRef} className="relative border-y border-hairline py-6 lg:py-8">
      {/* Desktop Horizontal Connecting Line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 right-0 top-[44px] hidden h-[2px] bg-hairline/70 lg:block"
      >
        <div
          ref={desktopLineRef}
          className="h-full w-full origin-left bg-gradient-to-r from-[#2F6F68] via-[#1B6EC2] via-60% to-[#5B3EE0] will-change-transform"
          style={{ transform: reducedMotion ? 'scaleX(1)' : 'scaleX(0)' }}
        />
      </div>

      {/* Mobile Vertical Connecting Line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-6 left-[11px] top-6 w-[2px] bg-hairline/70 lg:hidden"
      >
        <div
          ref={mobileLineRef}
          className="h-full w-full origin-top bg-gradient-to-b from-[#2F6F68] via-[#1B6EC2] via-60% to-[#5B3EE0] will-change-transform"
          style={{ transform: reducedMotion ? 'scaleY(1)' : 'scaleY(0)' }}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-4 lg:gap-7">
        {steps.map((phase, idx) => {
          const textAccent = accentColors[idx % accentColors.length];
          const dotColor = accentBarHex[idx % accentBarHex.length];
          return (
            <div
              key={phase.step}
              className="relative pl-8 lg:pl-0"
            >
              {/* Animated Step Node along the Connecting Line */}
              <div
                data-workflow-node
                aria-hidden="true"
                className="absolute left-0 top-1.5 flex h-6 w-6 items-center justify-center rounded-full border border-hairline bg-canvas shadow-sm lg:relative lg:top-0 lg:mb-5 will-change-transform"
              >
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: dotColor }}
                />
              </div>

              {/* Step Narrative Block */}
              <div data-workflow-step className="will-change-transform">
                <span className={`font-mono text-xs font-semibold tabular-nums ${textAccent}`}>
                  {phase.step}
                </span>
                <h4 className="mt-2 font-display text-base font-semibold text-ink">
                  {phase.title}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">{phase.detail}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
