import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { MOTION_EXPO_OUT, navigateToSection } from '../animations/gsapAnimations';
import { MagneticButton } from './MagneticButton';

export const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'services', label: 'Services' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
] as const;

interface NavbarProps {
  activeSection: string;
}

export function Navbar({ activeSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [navHidden, setNavHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  // Update the top scroll progress bar directly via GPU transform + smart hide/show on scroll direction
  useEffect(() => {
    let rafId = 0;
    let lastY = window.scrollY;
    let hiddenState = false;
    let scrolledState = window.scrollY > 24;

    const updateOnScroll = () => {
      rafId = 0;
      const currentY = window.scrollY;

      // 1. Update top progress bar without triggering React renders
      const bar = progressBarRef.current;
      if (bar) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? Math.min(1, Math.max(0, currentY / docHeight)) : 0;
        bar.style.transform = `scaleX(${progress})`;
      }

      // 2. Track elevated header state
      const nextScrolled = currentY > 24;
      if (nextScrolled !== scrolledState) {
        scrolledState = nextScrolled;
        setScrolled(nextScrolled);
      }

      // 3. Smart hide on scroll down, reveal immediately on scroll up
      const delta = currentY - lastY;
      if (currentY <= 88) {
        if (hiddenState) {
          hiddenState = false;
          setNavHidden(false);
        }
      } else if (delta > 8 && !hiddenState) {
        hiddenState = true;
        setNavHidden(true);
      } else if (delta < -6 && hiddenState) {
        hiddenState = false;
        setNavHidden(false);
      }

      lastY = currentY;
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateOnScroll);
    };

    updateOnScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (id: string, label?: string) => {
    setMobileOpen(false);
    setNavHidden(false);
    navigateToSection(id, label);
  };

  const shouldHide = navHidden && !mobileOpen;

  return (
    <>
      {/* Selected Work Palette Top Scroll Progress Indicator (always pinned at top) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 right-0 top-0 z-50 h-[2.5px] bg-transparent"
      >
        <div
          ref={progressBarRef}
          className="h-full origin-left bg-gradient-to-r from-[#80b3ad] via-[#3c9bf2] to-[#f48c68] will-change-transform"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      <motion.header
        initial={false}
        animate={{ y: shouldHide ? '-105%' : '0%' }}
        transition={{ duration: 0.36, ease: MOTION_EXPO_OUT }}
        className={`fixed left-0 right-0 top-0 z-40 border-b border-hairline bg-canvas/95 transition-shadow duration-300 will-change-transform ${
          scrolled ? 'shadow-[0_10px_30px_rgba(0,0,0,0.08)]' : ''
        }`}
      >
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:h-16 sm:gap-8 sm:px-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home', 'Overview');
            }}
            className="font-display text-base sm:text-lg font-bold tracking-tight text-ink whitespace-nowrap shrink-0 transition-opacity hover:opacity-80"
          >
            Ch. Sai Prakash
          </a>

          {/* Zone 2: 5 concise single-line text navigation links with animated active underline */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id, item.label);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    isActive ? 'text-ink' : 'text-muted hover:text-ink'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute left-0 right-0 -bottom-[2px] h-[2px] rounded-full bg-gradient-to-r from-[#80b3ad] via-[#3c9bf2] to-[#f48c68]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Magnetic Primary Action (Desktop) + Menu Trigger (Mobile) */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="hidden md:block">
              <MagneticButton
                type="button"
                strength={0.26}
                onClick={() => handleNavClick('contact', 'Contact')}
                className="btn-primary-sheen min-h-[40px] rounded-lg px-4 py-2 text-xs font-semibold"
              >
                <span>Get in Touch</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </MagneticButton>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-hairline bg-surface text-ink transition-colors hover:border-work-blue/60 md:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              id="mobile-nav-drawer"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: MOTION_EXPO_OUT }}
              className="border-t border-hairline bg-canvas px-5 py-4 md:hidden"
            >
              <ul className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavClick(item.id, item.label);
                        }}
                        aria-current={isActive ? 'page' : undefined}
                        className={`flex min-h-[44px] items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-surface text-ink'
                            : 'text-muted hover:bg-surface/60 hover:text-ink'
                        }`}
                      >
                        <span>{item.label}</span>
                        {isActive && (
                          <span className="font-mono text-xs text-work-teal">Active</span>
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}
