import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

/**
 * Smooth desktop follower dot and ring powered by GSAP `quickTo`.
 * Animates strictly transform (`x`, `y`, `scale`) and `opacity` for locked 60fps.
 * Uses gsap.context() + single-mount listener setup (zero mid-gesture teardown)
 * and automatically disables on touch devices and `prefers-reduced-motion`.
 */
export const CustomCursor: React.FC = () => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const visibleRef = useRef(false);
  const [cursorMode, setCursorMode] = useState<'default' | 'pointer' | 'project'>('default');
  const [pressed, setPressed] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    const root = rootRef.current;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!root || !dot || !ring) return;

    const ctx = gsap.context(() => {
      const moveDotX = gsap.quickTo(dot, 'x', { duration: 0.12, ease: 'power3.out' });
      const moveDotY = gsap.quickTo(dot, 'y', { duration: 0.12, ease: 'power3.out' });
      const moveRingX = gsap.quickTo(ring, 'x', { duration: 0.34, ease: 'power3.out' });
      const moveRingY = gsap.quickTo(ring, 'y', { duration: 0.34, ease: 'power3.out' });

      let lastMode: 'default' | 'pointer' | 'project' = 'default';

      const onPointerMove = (e: PointerEvent) => {
        if (e.pointerType !== 'mouse') return;

        if (!visibleRef.current) {
          visibleRef.current = true;
          setVisible(true);
        }

        moveDotX(e.clientX);
        moveDotY(e.clientY);
        moveRingX(e.clientX);
        moveRingY(e.clientY);

        const target = e.target as HTMLElement | null;
        let nextMode: 'default' | 'pointer' | 'project' = 'default';
        if (target?.closest('[data-cursor="project"]')) {
          nextMode = 'project';
        } else if (
          target?.closest('a, button, [role="button"], input, textarea, [data-cursor="magnetic"]')
        ) {
          nextMode = 'pointer';
        }

        if (nextMode !== lastMode) {
          lastMode = nextMode;
          setCursorMode(nextMode);
        }
      };

      const onPointerDown = (e: PointerEvent) => {
        if (e.pointerType === 'mouse') setPressed(true);
      };
      const onPointerUp = () => setPressed(false);
      const onLeave = () => {
        visibleRef.current = false;
        setVisible(false);
      };
      const onEnter = () => {
        visibleRef.current = true;
        setVisible(true);
      };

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
    }, root);

    return () => {
      ctx.revert();
    };
  }, []);

  const ringScale =
    cursorMode === 'project'
      ? pressed
        ? 1.95
        : 2.15
      : cursorMode === 'pointer'
        ? pressed
          ? 1.25
          : 1.48
        : pressed
          ? 0.85
          : 1;

  const dotScale = cursorMode === 'project' ? 0 : cursorMode === 'pointer' ? 1.35 : 1;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className={`fixed inset-0 pointer-events-none z-[95] hidden lg:block transition-opacity duration-200 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Trailing Outer Ring — transform + opacity only */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 will-change-transform"
      >
        <div
          className={`-translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border flex items-center justify-center transition-[transform,opacity,background-color,border-color] duration-200 ease-out will-change-transform ${
            cursorMode === 'project'
              ? 'border-[#2F6F68]/85 bg-[#09090B]/85'
              : cursorMode === 'pointer'
                ? 'border-[#1B6EC2]/80 bg-[#3c9bf2]/12'
                : 'border-zinc-500/50 bg-transparent'
          }`}
          style={{
            transform: `translate3d(-50%, -50%, 0) scale(${ringScale})`,
          }}
        >
          <span
            className={`font-mono text-[4.5px] font-semibold uppercase tracking-[0.18em] text-[#FAFAFA] transition-opacity duration-150 ${
              cursorMode === 'project' ? 'opacity-100' : 'opacity-0'
            }`}
          >
            View
          </span>
        </div>
      </div>

      {/* Crisp Center Dot — transform + opacity only */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 will-change-transform"
      >
        <div
          className={`w-1.5 h-1.5 rounded-full transition-[transform,opacity,background-color] duration-150 will-change-transform ${
            cursorMode === 'pointer' ? 'bg-[#2F6F68]' : 'bg-[#1B6EC2]'
          }`}
          style={{
            transform: `translate3d(-50%, -50%, 0) scale(${dotScale})`,
            opacity: cursorMode === 'project' ? 0 : 0.95,
          }}
        />
      </div>
    </div>
  );
};

export default CustomCursor;
