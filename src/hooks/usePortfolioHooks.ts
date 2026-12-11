import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initLenisSmoothScroll } from '../animations/gsapAnimations';

gsap.registerPlugin(ScrollTrigger);

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

/**
 * Initializes Lenis smooth scrolling synchronized with GSAP ScrollTrigger.
 * Gracefully falls back to native scroll when reduced motion is enabled.
 */
export function useSmoothScroll(enabled: boolean): void {
  useEffect(() => {
    const controller = initLenisSmoothScroll(!enabled);
    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => ScrollTrigger.refresh(), 180);
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.clearTimeout(resizeTimer);
      window.removeEventListener('resize', onResize);
      controller.destroy();
    };
  }, [enabled]);
}

/**
 * Tracks the currently active section via a rAF-throttled listener that only updates
 * React state when the active section ID actually changes (zero per-pixel App re-renders).
 */
export function useActiveSection(sectionIds: string[]): {
  activeSection: string;
} {
  const [activeSection, setActiveSection] = useState<string>(sectionIds[0] || 'home');

  useEffect(() => {
    let rafId = 0;
    let latestSection = sectionIds[0] || 'home';

    const update = () => {
      rafId = 0;
      const viewportMid = window.scrollY + window.innerHeight * 0.34;
      let current = sectionIds[0] || 'home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= viewportMid) {
          current = id;
        }
      }
      if (current !== latestSection) {
        latestSection = current;
        setActiveSection(current);
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [sectionIds]);

  return { activeSection };
}
