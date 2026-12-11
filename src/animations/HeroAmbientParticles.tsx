import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  alpha: number;
}

const PALETTE = ['#80b3ad', '#3c9bf2', '#f48c68', '#7a60f9'];

/**
 * Lightweight ambient gradient + drifting particle network for the Hero section.
 * Lazy-loaded, pauses automatically via IntersectionObserver when scrolled off-screen,
 * and disables animation when `prefers-reduced-motion` is enabled.
 */
export const HeroAmbientParticles: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let isVisible = true;
    let width = container.clientWidth;
    let height = container.clientHeight;
    const isSmallScreen = window.innerWidth < 768;
    const count = isSmallScreen ? 14 : 28;
    const maxLinkDist = isSmallScreen ? 95 : 135;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      width = container.clientWidth;
      height = container.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const particles: Particle[] = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.24,
      radius: 1.3 + Math.random() * 1.6,
      color: PALETTE[idx % PALETTE.length],
      alpha: 0.22 + Math.random() * 0.28,
    }));

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.02 }
    );
    observer.observe(container);

    window.addEventListener('resize', resize, { passive: true });

    const draw = () => {
      if (isVisible) {
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.globalAlpha = p.alpha;
          ctx.fill();

          for (let j = i + 1; j < particles.length; j++) {
            const q = particles[j];
            const dx = p.x - q.x;
            const dy = p.y - q.y;
            const dist = Math.hypot(dx, dy);
            if (dist < maxLinkDist) {
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(q.x, q.y);
              ctx.strokeStyle = p.color;
              ctx.globalAlpha = (1 - dist / maxLinkDist) * 0.14;
              ctx.lineWidth = 0.75;
              ctx.stroke();
            }
          }
        }
        ctx.globalAlpha = 1;
      }

      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-[1]"
    >
      {/* Subtle Breathing Selected-Work Gradient Aura */}
      <div
        className="absolute -top-24 -left-24 w-[420px] h-[420px] sm:w-[560px] sm:h-[560px] rounded-full opacity-[0.14] animate-hero-drift"
        style={{
          background:
            'radial-gradient(circle, rgba(128,179,173,0.6) 0%, rgba(60,155,242,0.22) 45%, transparent 72%)',
        }}
      />
      <div
        className="absolute bottom-[-12%] right-[-10%] w-[380px] h-[380px] sm:w-[540px] sm:h-[540px] rounded-full opacity-[0.12] animate-hero-drift-reverse"
        style={{
          background:
            'radial-gradient(circle, rgba(244,140,104,0.52) 0%, rgba(122,96,249,0.22) 48%, transparent 74%)',
        }}
      />
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
};

export default HeroAmbientParticles;
