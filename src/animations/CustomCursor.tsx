import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

/**
 * Smooth desktop follower cursor powered by GSAP `quickTo` (60fps GPU transforms).
 * Grows and morphs on links, buttons, and `[data-cursor="project"]` cards.
 * Lazy-loaded and strictly disabled on touch devices and `prefers-reduced-motion`.
 */
export const CustomCursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [cursorMode, setCursorMode] = useState<'default' | 'pointer' | 'project'>('default');
  const [pressed, setPressed] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const moveDotX = gsap.quickTo(dot, 'x', { duration: 0.14, ease: 'power3.out' });
    const moveDotY = gsap.quickTo(dot, 'y', { duration: 0.14, ease: 'power3.out' });
    const moveRingX = gsap.quickTo(ring, 'x', { duration: 0.36, ease: 'power3.out' });
    const moveRingY = gsap.quickTo(ring, 'y', { duration: 0.36, ease: 'power3.out' });

    const onPointerMove = (e: PointerEvent) => {
      if (!visible) setVisible(true);
      moveDotX(e.clientX);
      moveDotY(e.clientY);
      moveRingX(e.clientX);
      moveRingY(e.clientY);

      const target = e.target as HTMLElement | null;
      if (!target) {
        setCursorMode('default');
        return;
      }

      if (target.closest('[data-cursor="project"]')) {
        setCursorMode('project');
      } else if (
        target.closest('a, button, [role="button"], input, textarea, [data-cursor="magnetic"]')
      ) {
        setCursorMode('pointer');
      } else {
        setCursorMode('default');
      }
    };

    const onPointerDown = () => setPressed(true);
    const onPointerUp = () => setPressed(false);
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
    };
  }, [visible]);

  const ringSize =
    cursorMode === 'project'
      ? 'w-20 h-20 border-[#80b3ad]/80 bg-[#09090B]/75'
      : cursorMode === 'pointer'
      ? 'w-12 h-12 border-[#3c9bf2]/80 bg-[#3c9bf2]/10'
      : 'w-8 h-8 border-zinc-400/65 bg-transparent';

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 pointer-events-none z-[95] hidden lg:block transition-opacity duration-200 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Trailing Outer Ring */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full border flex items-center justify-center transition-[width,height,background-color,border-color,transform] duration-200 ease-out will-change-transform ${ringSize}`}
        style={{
          scale: pressed ? '0.86' : '1',
        }}
      >
        {cursorMode === 'project' && (
          <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-[#80b3ad]">
            View
          </span>
        )}
      </div>

      {/* Crisp Center Dot */}
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full transition-[width,height,background-color,opacity] duration-150 will-change-transform ${
          cursorMode === 'project'
            ? 'w-0 h-0 opacity-0'
            : cursorMode === 'pointer'
            ? 'w-2 h-2 bg-[#80b3ad] opacity-100'
            : 'w-1.5 h-1.5 bg-[#3c9bf2] opacity-90'
        }`}
      />
    </div>
  );
};

export default CustomCursor;
