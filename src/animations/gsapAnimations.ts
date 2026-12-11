import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

// Register GSAP ScrollTrigger once at module load
gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

/**
 * Premium easing curves shared across GSAP and Framer Motion modules.
 */
export const EASE_EXPO_OUT = 'expo.out';
export const EASE_POWER3_OUT = 'power3.out';
export const MOTION_EXPO_OUT: [number, number, number, number] = [0.19, 1, 0.22, 1];
export const MOTION_POWER3_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export interface LenisController {
  lenis: Lenis | null;
  scrollTo: (target: string | number | HTMLElement, options?: { offset?: number; immediate?: boolean }) => void;
  destroy: () => void;
}

// Module-level active controller so any component can trigger Lenis-powered smooth navigation
let activeLenisController: LenisController | null = null;
let sectionTransitionListener: ((label: string | null) => void) | null = null;

export function registerSectionTransitionListener(listener: ((label: string | null) => void) | null) {
  sectionTransitionListener = listener;
}

/**
 * Exponential ease-out curve matching GSAP expo.out for Lenis programmatic scrolling.
 */
function expoOutEasing(t: number): number {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

/**
 * Initializes Lenis smooth scrolling synced directly to GSAP's ticker & ScrollTrigger.
 * Automatically degrades to native scrolling when `prefers-reduced-motion` is enabled
 * or on coarse touch pointers where native momentum scrolling feels best at 60fps.
 */
export function initLenisSmoothScroll(reducedMotion: boolean): LenisController {
  if (typeof window === 'undefined' || reducedMotion) {
    const fallbackController: LenisController = {
      lenis: null,
      scrollTo: (target, options) => {
        if (typeof target === 'number') {
          window.scrollTo({ top: target, behavior: reducedMotion ? 'auto' : 'smooth' });
          return;
        }
        const el = typeof target === 'string' ? document.querySelector(target) : target;
        if (el instanceof HTMLElement) {
          const offset = options?.offset ?? -72;
          const top = el.getBoundingClientRect().top + window.scrollY + offset;
          window.scrollTo({ top, behavior: reducedMotion ? 'auto' : 'smooth' });
        }
      },
      destroy: () => {},
    };
    activeLenisController = fallbackController;
    return fallbackController;
  }

  const lenis = new Lenis({
    lerp: 0.088,
    smoothWheel: true,
    wheelMultiplier: 0.95,
    touchMultiplier: 1.35,
    syncTouch: false,
  });

  // Keep ScrollTrigger measurements synchronized with Lenis' virtual scroll position
  lenis.on('scroll', ScrollTrigger.update);

  const tick = (time: number) => {
    lenis.raf(time * 1000);
  };
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  const controller: LenisController = {
    lenis,
    scrollTo: (target, options) => {
      lenis.scrollTo(target, {
        offset: options?.offset ?? -72,
        duration: options?.immediate ? 0 : 1.1,
        easing: expoOutEasing,
        immediate: options?.immediate ?? false,
      });
    },
    destroy: () => {
      gsap.ticker.remove(tick);
      lenis.off('scroll', ScrollTrigger.update);
      lenis.destroy();
      if (activeLenisController === controller) {
        activeLenisController = null;
      }
    },
  };

  activeLenisController = controller;
  return controller;
}

/**
 * Smoothly navigates to a section by DOM id with a crisp optional transition pulse.
 */
export function navigateToSection(sectionId: string, label?: string) {
  const cleanId = sectionId.replace(/^#/, '');
  const target = document.getElementById(cleanId);
  if (!target) return;

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReduced && sectionTransitionListener) {
    const formattedLabel =
      label ||
      cleanId
        .replace(/[-_]/g, ' ')
        .replace(/\b\w/g, (char) => char.toUpperCase());
    sectionTransitionListener(formattedLabel);
    window.setTimeout(() => {
      sectionTransitionListener?.(null);
    }, 340);
  }

  const offset = cleanId === 'home' ? 0 : -72;
  if (activeLenisController) {
    activeLenisController.scrollTo(target, { offset });
  } else {
    const top = target.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top, behavior: prefersReduced ? 'auto' : 'smooth' });
  }
}

/**
 * Registers GPU-composited GSAP ScrollTrigger entrance & stagger animations across
 * sections tagged with `data-anim="reveal-section"` and `data-anim="stagger-group"`.
 * Uses `gsap.context` for deterministic cleanup and never traps content invisible.
 */
export function registerSectionReveals(root: HTMLElement | null, reducedMotion: boolean): () => void {
  if (!root || reducedMotion) {
    return () => {};
  }

  const ctx = gsap.context(() => {
    // 1. Section headers / blocks fade + slide up on entry
    const revealEls = gsap.utils.toArray<HTMLElement>('[data-anim="reveal-section"]');
    revealEls.forEach((el) => {
      gsap.fromTo(
        el,
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          ease: EASE_EXPO_OUT,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
        }
      );
    });

    // 2. Staggered card / item groups
    const groups = gsap.utils.toArray<HTMLElement>('[data-anim="stagger-group"]');
    groups.forEach((group) => {
      const items = group.querySelectorAll<HTMLElement>('[data-anim="stagger-item"]');
      if (!items.length) return;

      gsap.fromTo(
        items,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.085,
          ease: EASE_POWER3_OUT,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: group,
            start: 'top 88%',
            once: true,
          },
        }
      );
    });
  }, root);

  // Refresh ScrollTrigger measurements once fonts/images settle
  const refreshTimer = window.setTimeout(() => {
    ScrollTrigger.refresh();
  }, 450);

  return () => {
    window.clearTimeout(refreshTimer);
    ctx.revert();
  };
}
