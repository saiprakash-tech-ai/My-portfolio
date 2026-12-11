import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import {
  navigateToSection,
  registerSectionReveals,
  registerSectionTransitionListener,
} from './animations/gsapAnimations';
import { SectionTransitionOverlay } from './animations/MotionPrimitives';
import { Preloader } from './animations/Preloader';
import { AboutSection } from './components/AboutSection';
import { AskSaiPrakashAssistant } from './components/AskSaiPrakashAssistant';
import { ContactSection } from './components/ContactSection';
import {
  MatchboxShowcaseSection,
  MonographEditorialSection,
  PracticeStackSection,
} from './components/EditorialShowcaseSections';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { FreelancingSection } from './components/FreelancingSection';
import { NAV_ITEMS, Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeModal } from './components/ResumeModal';
import { ShowcaseDeckSection } from './components/ShowcaseDeckSection';
import { PanoramicSpreadHero } from '@/components/ui/panoramic-spread-hero';
import {
  useActiveSection,
  usePrefersReducedMotion,
  useSmoothScroll,
} from './hooks/usePortfolioHooks';
import { checkBackendHealth, getConfiguredApiBaseUrl } from './services/api';
import type { BackendStatus } from './types/portfolio';

// Lazy-load desktop-only custom cursor so mobile bundle & frame budget stay light
const CustomCursor = lazy(() => import('./animations/CustomCursor'));

export default function App() {
  const reducedMotion = usePrefersReducedMotion();
  const sectionIds = useMemo(() => ['home', ...NAV_ITEMS.map((item) => item.id)], []);
  const { activeSection } = useActiveSection(sectionIds);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [prefilledSubject, setPrefilledSubject] = useState<string | undefined>(undefined);
  const [prefillNonce, setPrefillNonce] = useState(0);
  const [transitionLabel, setTransitionLabel] = useState<string | null>(null);
  const [isDesktopPointer, setIsDesktopPointer] = useState(false);
  const [heroReady, setHeroReady] = useState(reducedMotion);
  const mainRef = useRef<HTMLElement | null>(null);
  const [backendStatus, setBackendStatus] = useState<BackendStatus>({
    mode: 'frontend-preview',
    apiBaseUrl: getConfiguredApiBaseUrl(),
    checked: false,
  });

  useSmoothScroll(!reducedMotion);

  // Detect desktop fine pointer once for lazy-loading custom cursor
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setIsDesktopPointer(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Wire section-to-section navigation transition pulse
  useEffect(() => {
    registerSectionTransitionListener(setTransitionLabel);
    return () => registerSectionTransitionListener(null);
  }, []);

  // Register GSAP ScrollTrigger section & stagger reveals synced with Lenis
  useEffect(() => {
    return registerSectionReveals(mainRef.current, reducedMotion);
  }, [reducedMotion]);

  const handlePreloaderComplete = useCallback(() => {
    setHeroReady(true);
  }, []);

  const handleFreelanceInquiry = (subject: string) => {
    setPrefilledSubject(subject);
    setPrefillNonce((n) => n + 1);
    navigateToSection('contact', 'Contact');
  };

  useEffect(() => {
    let active = true;
    checkBackendHealth().then((status) => {
      if (active) setBackendStatus(status);
    });
    return () => {
      active = false;
    };
  }, []);

  // Dynamically sync canonical URL for SPA SEO hygiene
  useEffect(() => {
    if (typeof document === 'undefined') return;
    let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'canonical';
      document.head.appendChild(link);
    }
    link.href = `${window.location.origin}${window.location.pathname}`;
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-canvas text-ink">
        {/* Clean Preloader with Counter & Curtain Exit */}
        <Preloader reducedMotion={reducedMotion} onComplete={handlePreloaderComplete} />

        {/* Lazy-Loaded Desktop Follower Cursor */}
        {isDesktopPointer && !reducedMotion && (
          <Suspense fallback={null}>
            <CustomCursor />
          </Suspense>
        )}

        {/* Section-to-Section Smooth Transition Indicator */}
        <SectionTransitionOverlay activeLabel={transitionLabel} />

        {/* Accessible Skip Navigation Link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground"
        >
          Skip to main content
        </a>

        <Navbar activeSection={activeSection} />

        <main id="main-content" ref={mainRef}>
          <MonographEditorialSection
            heroReady={heroReady}
            onInquire={handleFreelanceInquiry}
            onOpenResume={() => setResumeOpen(true)}
          />
          <AboutSection onInquire={handleFreelanceInquiry} />
          <PanoramicSpreadHero
            eyebrow="Selected Craft"
            title="Engineering Intelligence."
            description="Scroll to unspool the visual rhythm—disciplined enterprise Java backends, applied AI pipelines, and custom freelance systems."
          />
          <ProjectsSection />
          <MatchboxShowcaseSection onInquire={handleFreelanceInquiry} />
          <ShowcaseDeckSection onInquire={handleFreelanceInquiry} />
          <FreelancingSection onInquire={handleFreelanceInquiry} />
          <PracticeStackSection />
          <ExperienceSection />
          <ContactSection
            backendStatus={backendStatus}
            onOpenResume={() => setResumeOpen(true)}
            prefilledSubject={prefilledSubject}
            prefillNonce={prefillNonce}
          />
        </main>

        <Footer onOpenResume={() => setResumeOpen(true)} />

        <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
        <AskSaiPrakashAssistant backendStatus={backendStatus} />
      </div>
    </MotionConfig>
  );
}
