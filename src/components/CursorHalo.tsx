import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePortfolioHooks';

export function CursorHalo() {
  const haloRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const halo = haloRef.current;
    if (!halo) return;

    let targetX = -420;
    let targetY = -420;
    let currentX = -420;
    let currentY = -420;
    let frameId = 0;
    let running = false;

    const tick = () => {
      const dx = targetX - currentX;
      const dy = targetY - currentY;
      currentX += dx * 0.16;
      currentY += dy * 0.16;
      halo.style.transform = `translate3d(${currentX - 180}px, ${currentY - 180}px, 0)`;

      // Stop RAF loop cleanly once pointer settles so idle CPU usage is 0%
      if (Math.abs(dx) > 0.35 || Math.abs(dy) > 0.35) {
        frameId = requestAnimationFrame(tick);
      } else {
        running = false;
      }
    };

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!running) {
        running = true;
        frameId = requestAnimationFrame(tick);
      }
    };

    window.addEventListener('pointermove', onMove, { passive: true });

    return () => {
      window.removeEventListener('pointermove', onMove);
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div
      ref={haloRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-10 hidden h-[340px] w-[340px] rounded-full opacity-45 will-change-transform lg:block"
      style={{
        background:
          'radial-gradient(circle, rgba(128,179,173,0.10) 0%, rgba(60,155,242,0.045) 42%, transparent 72%)',
        transform: 'translate3d(-420px, -420px, 0)',
      }}
    />
  );
}
