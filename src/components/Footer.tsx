import { navigateToSection } from '../animations/gsapAnimations';
import { PORTFOLIO_CONFIG } from '../config/portfolioData';

interface FooterProps {
  onOpenResume: () => void;
}

const FOOTER_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'services', label: 'Services' },
  { id: 'experience', label: 'Experience' },
] as const;

export function Footer({ onOpenResume }: FooterProps) {
  const { profile } = PORTFOLIO_CONFIG;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-hairline bg-surface/40 pt-10 pb-24 sm:pb-20">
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
            {FOOTER_LINKS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigateToSection(item.id, item.label);
                }}
                className="transition-colors hover:text-ink"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={onOpenResume}
              className="transition-colors hover:text-ink"
            >
              Resume
            </button>
          </nav>
        </div>
      </div>
    </footer>
  );
}
