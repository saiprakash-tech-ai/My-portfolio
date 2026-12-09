import { Moon, Sun } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../config/portfolioData';

interface FooterProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenResume: () => void;
}

export function Footer({ theme, onToggleTheme, onOpenResume }: FooterProps) {
  const { profile } = PORTFOLIO_CONFIG;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-hairline bg-surface/40 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
        <div>
          <p className="font-display text-sm font-bold tracking-tight text-ink">
            {profile.fullName}
          </p>
          <p className="mt-0.5 text-xs text-muted">
            {profile.tagline} · © {currentYear}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5 text-xs text-muted">
            <a href="#about" className="transition-colors hover:text-ink">
              About
            </a>
            <a href="#projects" className="transition-colors hover:text-ink">
              Projects
            </a>
            <a href="#services" className="transition-colors hover:text-ink">
              Services
            </a>
            <a href="#experience" className="transition-colors hover:text-ink">
              Experience
            </a>
            <button
              type="button"
              onClick={onOpenResume}
              className="transition-colors hover:text-ink"
            >
              Resume
            </button>
          </nav>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-hairline bg-canvas px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:border-work-teal/60 hover:text-ink whitespace-nowrap"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-3.5 w-3.5 text-work-coral" aria-hidden="true" />
                <span>Light</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-work-indigo" aria-hidden="true" />
                <span>Dark</span>
              </>
            )}
          </button>
        </div>
      </div>
    </footer>
  );
}
