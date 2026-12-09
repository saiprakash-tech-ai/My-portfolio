import { useEffect, useMemo, useState } from 'react';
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
  useTheme,
} from './hooks/usePortfolioHooks';
import { checkBackendHealth, getConfiguredApiBaseUrl } from './services/api';
import type { BackendStatus } from './types/portfolio';

export default function App() {
  const reducedMotion = usePrefersReducedMotion();
  const { theme, toggleTheme } = useTheme();
  const sectionIds = useMemo(() => ['home', ...NAV_ITEMS.map((item) => item.id)], []);
  const { activeSection } = useActiveSection(sectionIds);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [prefilledSubject, setPrefilledSubject] = useState<string | undefined>(undefined);
  const [prefillNonce, setPrefillNonce] = useState(0);
  const [backendStatus, setBackendStatus] = useState<BackendStatus>({
    mode: 'frontend-preview',
    apiBaseUrl: getConfiguredApiBaseUrl(),
    checked: false,
  });

  useSmoothScroll(!reducedMotion);

  const handleFreelanceInquiry = (subject: string) => {
    setPrefilledSubject(subject);
    setPrefillNonce((n) => n + 1);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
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
    <div className="relative min-h-screen bg-canvas text-ink">
      {/* Accessible Skip Navigation Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground"
      >
        Skip to main content
      </a>

      <Navbar
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main id="main-content">
        <MonographEditorialSection
          theme={theme}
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
        <MatchboxShowcaseSection theme={theme} onInquire={handleFreelanceInquiry} />
        <ShowcaseDeckSection theme={theme} onInquire={handleFreelanceInquiry} />
        <FreelancingSection onInquire={handleFreelanceInquiry} />
        <PracticeStackSection theme={theme} />
        <ExperienceSection />
        <ContactSection
          backendStatus={backendStatus}
          onOpenResume={() => setResumeOpen(true)}
          prefilledSubject={prefilledSubject}
          prefillNonce={prefillNonce}
        />
      </main>

      <Footer
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenResume={() => setResumeOpen(true)}
      />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      <AskSaiPrakashAssistant backendStatus={backendStatus} />
    </div>
  );
}
