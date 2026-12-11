import { Suspense, lazy, useMemo } from 'react';
import {
  StackScroll,
  type StackCard,
  type Tone,
} from '@/components/ui/cue-stacked-deck-scroll-reveal';
import {
  Elias,
  type EliasBook,
  type EliasLetter,
} from '@/components/ui/elias-author-hero';
import {
  MatchboxCarousel,
  type MatchboxItem,
} from '@/components/ui/matchbox-carousel';
import { navigateToSection } from '../animations/gsapAnimations';
import { KeywordHighlight } from '../animations/MotionPrimitives';
import { PORTFOLIO_CONFIG } from '../config/portfolioData';

const HeroAmbientParticles = lazy(() => import('../animations/HeroAmbientParticles'));

const FREELANCE_MATCHBOX_COVER = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 720">
  <defs>
    <linearGradient id="fbg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#09090B"/>
      <stop offset="100%" stop-color="#141418"/>
    </linearGradient>
    <pattern id="fgrid" width="42" height="42" patternUnits="userSpaceOnUse">
      <path d="M 42 0 L 0 0 0 42" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="900" height="720" fill="url(#fbg)"/>
  <rect width="900" height="720" fill="url(#fgrid)"/>
  <circle cx="720" cy="180" r="170" fill="#7a60f9" fill-opacity="0.14"/>
  <rect x="72" y="84" width="756" height="552" rx="22" fill="none" stroke="rgba(255,255,255,0.14)" stroke-width="1.5"/>
  <text x="118" y="182" fill="#f48c68" font-family="ui-monospace, monospace" font-size="18" letter-spacing="3">CUSTOM FREELANCING</text>
  <text x="118" y="256" fill="#FAFAFA" font-family="ui-sans-serif, system-ui, sans-serif" font-size="48" font-weight="700">Tailored Software Builds</text>
  <text x="118" y="314" fill="#A1A1AA" font-family="ui-sans-serif, system-ui, sans-serif" font-size="22">Java &amp; FastAPI Backends · AI/RAG · React UI</text>
  <g fill="rgba(24,24,27,0.9)" stroke-width="1.4">
    <rect x="118" y="392" width="206" height="148" rx="14" stroke="#3c9bf2"/>
    <rect x="348" y="392" width="206" height="148" rx="14" stroke="#80b3ad"/>
    <rect x="578" y="392" width="206" height="148" rx="14" stroke="#7a60f9"/>
  </g>
  <text x="142" y="452" fill="#FAFAFA" font-family="ui-sans-serif, sans-serif" font-size="20" font-weight="600">REST APIs</text>
  <text x="142" y="492" fill="#3c9bf2" font-family="ui-monospace, monospace" font-size="14">JAVA · FASTAPI</text>
  <text x="372" y="452" fill="#FAFAFA" font-family="ui-sans-serif, sans-serif" font-size="20" font-weight="600">Applied AI</text>
  <text x="372" y="492" fill="#80b3ad" font-family="ui-monospace, monospace" font-size="14">RAG · LLMS</text>
  <text x="602" y="452" fill="#FAFAFA" font-family="ui-sans-serif, sans-serif" font-size="20" font-weight="600">Web Apps</text>
  <text x="602" y="492" fill="#9480FF" font-family="ui-monospace, monospace" font-size="14">REACT · TS</text>
</svg>`)}`;

const KEYSTROKE_SVG_COVER = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 1000">
  <defs>
    <linearGradient id="kbg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#09090B"/>
      <stop offset="100%" stop-color="#141418"/>
    </linearGradient>
    <pattern id="kgrid" width="44" height="44" patternUnits="userSpaceOnUse">
      <path d="M 44 0 L 0 0 0 44" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="900" height="1000" fill="url(#kbg)"/>
  <rect width="900" height="1000" fill="url(#kgrid)"/>
  <circle cx="450" cy="360" r="220" fill="#3c9bf2" fill-opacity="0.12"/>
  <g stroke="rgba(255,255,255,0.16)" fill="none" stroke-width="1.5">
    <rect x="96" y="210" width="708" height="320" rx="22"/>
    <polyline points="140,410 220,410 250,310 305,455 365,275 430,430 495,320 555,440 620,295 685,410 760,410" stroke="#3c9bf2" stroke-width="3.2"/>
  </g>
  <g fill="#f48c68">
    <circle cx="250" cy="310" r="6.5"/>
    <circle cx="365" cy="275" r="6.5"/>
    <circle cx="495" cy="320" r="6.5"/>
    <circle cx="620" cy="295" r="6.5"/>
  </g>
  <text x="96" y="620" fill="#3c9bf2" font-family="ui-monospace, monospace" font-size="18" letter-spacing="3">BEHAVIORAL BIOMETRICS</text>
  <text x="96" y="676" fill="#FAFAFA" font-family="ui-sans-serif, system-ui, sans-serif" font-size="42" font-weight="700">Dwell &amp; Flight Latency</text>
  <text x="96" y="726" fill="#A1A1AA" font-family="ui-sans-serif, system-ui, sans-serif" font-size="22">Keystroke Rhythm Signature Verification</text>
</svg>`)}`;

const NLP_MODERATION_SVG_COVER = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 1000">
  <defs>
    <linearGradient id="nbg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#09090B"/>
      <stop offset="100%" stop-color="#141418"/>
    </linearGradient>
    <pattern id="ngrid" width="44" height="44" patternUnits="userSpaceOnUse">
      <path d="M 44 0 L 0 0 0 44" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="900" height="1000" fill="url(#nbg)"/>
  <rect width="900" height="1000" fill="url(#ngrid)"/>
  <circle cx="640" cy="340" r="210" fill="#7a60f9" fill-opacity="0.12"/>
  <g fill="rgba(24,24,27,0.9)" stroke-width="1.4">
    <rect x="96" y="200" width="708" height="84" rx="14" stroke="rgba(128,179,173,0.45)"/>
    <rect x="96" y="314" width="590" height="84" rx="14" stroke="rgba(60,155,242,0.45)"/>
    <rect x="96" y="428" width="656" height="84" rx="14" stroke="rgba(244,140,104,0.45)"/>
  </g>
  <rect x="128" y="232" width="180" height="20" rx="6" fill="#80b3ad" opacity="0.9"/>
  <rect x="330" y="232" width="140" height="20" rx="6" fill="#A1A1AA" opacity="0.45"/>
  <rect x="128" y="346" width="220" height="20" rx="6" fill="#3c9bf2" opacity="0.9"/>
  <rect x="128" y="460" width="160" height="20" rx="6" fill="#f48c68" opacity="0.9"/>
  <rect x="310" y="460" width="190" height="20" rx="6" fill="#A1A1AA" opacity="0.45"/>
  <text x="96" y="620" fill="#9480FF" font-family="ui-monospace, monospace" font-size="18" letter-spacing="3">NLP CLASSIFICATION</text>
  <text x="96" y="676" fill="#FAFAFA" font-family="ui-sans-serif, system-ui, sans-serif" font-size="42" font-weight="700">Multi-Label Toxicity</text>
  <text x="96" y="726" fill="#A1A1AA" font-family="ui-sans-serif, system-ui, sans-serif" font-size="22">Contextual Preprocessing &amp; Review Signals</text>
</svg>`)}`;

export function PracticeStackSection() {
  const stackCards: StackCard[] = useMemo(() => {
    const tones: Tone[] = ['1', '2', '3', '4', '5'];
    return PORTFOLIO_CONFIG.projects.map((project, index) => {
      const image =
        project.coverImage ??
        (project.visualType === 'keystroke-svg'
          ? KEYSTROKE_SVG_COVER
          : NLP_MODERATION_SVG_COVER);

      const isResearch = project.id === 'brain-tumor-adversarial-robustness';
      return {
        id: project.id,
        eyebrow: `${String(index + 1).padStart(2, '0')} · ${project.status}`,
        title: project.title,
        body: project.shortDescription,
        cta: isResearch ? 'View research track' : 'Inspect architecture',
        href: isResearch ? '#experience' : '#projects',
        image,
        imageAlt: `${project.title} architecture visual`,
        tone: tones[index % tones.length],
      };
    });
  }, []);

  const handleCardAction = (card: StackCard) => {
    const targetId = (card.href ?? '#projects').replace('#', '');
    navigateToSection(targetId, targetId === 'experience' ? 'Research' : 'Projects');
  };

  return (
    <div className="relative border-t border-hairline bg-canvas">
      <div
        data-anim="reveal-section"
        className="mx-auto max-w-6xl px-5 pt-16 pb-6 sm:px-8 sm:pt-28 sm:pb-8"
      >
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-wider text-work-indigo">
              Case Study Archive
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.08] tracking-tight text-ink">
              Stacked <KeywordHighlight tone="indigo" variant="underline">Engineering</KeywordHighlight> Deck
            </h2>
          </div>
          <p className="max-w-sm text-sm text-muted">
            Scroll through the pinned sequence as each system stacks into view and peels back to
            reveal the next build.
          </p>
        </div>
      </div>

      <StackScroll
        cards={stackCards}
        showHints={false}
        enableStandaloneLenis={false}
        theme="light"
        onCardAction={handleCardAction}
      />
    </div>
  );
}

interface MonographEditorialSectionProps {
  onInquire: (subject: string) => void;
  onOpenResume?: () => void;
}

const HERO_MARQUEE_ITEMS = [
  'Java Backend Engineering',
  'Custom Freelancing',
  'Applied AI & Machine Learning',
  'Retrieval-Augmented Generation',
  'Hybrid CNN-Transformer Research',
  'Enterprise System Architecture',
  'Adversarial Robustness',
];

const MARQUEE_SLASH_COLORS = [
  'text-work-teal',
  'text-work-coral',
  'text-work-blue',
  'text-work-indigo',
] as const;

export function MonographEditorialSection({
  onInquire,
  onOpenResume,
}: MonographEditorialSectionProps) {
  const volumes: EliasBook[] = useMemo(
    () => [
      {
        label: 'Volume 01',
        title: 'Clinical Guidelines RAG',
        coverLines: ['Clinical', 'RAG', 'Systems'],
        topics: ['RAG', 'FastAPI'],
        art: 'sunrise',
        colors: { cover: '#80b3ad', type: '#09090b', spine: '#5f948e' },
        chapter: 'Architecture Note',
        chapterTitle: 'Grounded Retrieval',
        text: 'Chunks approved clinical guidelines into dense vectors and constrains LLM synthesis strictly to retrieved context.',
      },
      {
        label: 'Volume 02',
        title: 'Hybrid CNN-Transformer MRI',
        coverLines: ['Hybrid', 'CNN-ViT', 'MRI'],
        topics: ['M.Tech', 'Robustness'],
        art: 'path',
        colors: { cover: '#f48c68', type: '#09090b', spine: '#d46c48' },
        chapter: 'M.Tech Thesis',
        chapterTitle: 'Adversarial Evaluation',
        text: 'Pairs local convolutional stems with global self-attention blocks to quantify MRI classifier sensitivity across attack families.',
      },
      {
        label: 'Volume 03',
        title: 'Encrypted Traffic ML',
        coverLines: ['Encrypted', 'Traffic', 'Flows'],
        topics: ['ML', 'Security'],
        art: 'days',
        colors: { cover: '#3c9bf2', type: '#09090b', spine: '#227cd1' },
        chapter: 'Flow Modeling',
        chapterTitle: 'Metadata Features',
        text: 'Categorizes encrypted network traffic using packet timing, directionality, and burst distributions without payload inspection.',
      },
      {
        label: 'Volume 04',
        title: 'Java Backend & Freelance',
        coverLines: ['Enterprise', 'Backend', 'Craft'],
        topics: ['Java EE', 'Freelance'],
        art: 'lamp',
        colors: { cover: '#7a60f9', type: '#ffffff', spine: '#5c42dd' },
        chapter: 'Production Craft',
        chapterTitle: 'Reliable Systems',
        text: 'Disciplined Java EE backends, Oracle SQL integrity, CI/CD reliability, and custom freelance web & AI software delivery.',
      },
    ],
    [],
  );

  const notesLetter: EliasLetter = useMemo(
    () => ({
      eyebrow: 'Notes on Systems',
      greeting: 'Engineering principle,',
      stamp: 'Verified',
      postmark: 'BUILD',
      seal: PORTFOLIO_CONFIG.profile.monogram,
      sealing: 'Archived Note',
      counter: 'Note',
      messages: [
        PORTFOLIO_CONFIG.profile.philosophy,
        PORTFOLIO_CONFIG.profile.careerGoals,
        PORTFOLIO_CONFIG.freelancing.availabilityNote,
      ],
    }),
    [],
  );

  const sectionShortcuts = useMemo(
    () => [
      { label: 'Projects', href: '#projects' },
      { label: 'Services', href: '#services' },
      { label: 'Research', href: '#experience' },
      ...(onOpenResume ? [{ label: 'Resume', href: '#resume' }] : []),
      { label: 'Contact', href: '#contact' },
    ],
    [onOpenResume],
  );

  const handleBookLinkClick = (book: EliasBook) => {
    if (book.title.includes('Freelance')) {
      onInquire('Custom Freelance Software Project Inquiry');
      return;
    }
    const targetId = book.title.includes('MRI') ? 'experience' : 'projects';
    navigateToSection(targetId, targetId === 'experience' ? 'Research' : 'Projects');
  };

  const handleSocialLinkClick = (link: { label: string; href: string }) => {
    if (link.href === '#resume' && onOpenResume) {
      onOpenResume();
      return;
    }
    if (link.href.startsWith('#')) {
      const targetId = link.href.slice(1);
      navigateToSection(targetId, link.label);
    }
  };

  return (
    <div id="home" className="relative bg-canvas pt-14 sm:pt-16 overflow-x-clip">
      {/* Lazy-loaded subtle animated gradient + ambient particle field */}
      <Suspense fallback={null}>
        <HeroAmbientParticles />
      </Suspense>

      <div className="relative z-[2]">
        <Elias
          name={{ first: 'SAI', last: 'PRAKASH' }}
          intro={{
            roles: ['System Engineer', 'Java Backend', 'Freelancer'],
            headline: ['Engineering', 'Intelligence.', 'Building Impact.'],
            description: PORTFOLIO_CONFIG.profile.aboutLead,
          }}
          books={volumes}
          bookCard={{
            href: '#projects',
            open: 'Open notebook for',
            close: 'Close and view next volume',
            folio: '01',
          }}
          letter={notesLetter}
          socialLinks={sectionShortcuts}
          showSplash={false}
          showNavbar={false}
          showCustomCursor={false}
          enableInkSpotlight={false}
          headingTag="h1"
          theme="light"
          onBookLinkClick={handleBookLinkClick}
          onSocialLinkClick={handleSocialLinkClick}
        />
      </div>

      {/* Full-Width Credential Strip (Selected Work Topic Colors) */}
      <div
        data-anim="reveal-section"
        className="relative z-[2] mx-auto max-w-6xl px-4 pb-8 pt-1 sm:px-8 sm:pb-10 sm:pt-2"
      >
        <div className="grid grid-cols-1 divide-y divide-hairline border-y border-hairline sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="py-3.5 sm:py-5 sm:pr-6">
            <p className="font-mono text-xs font-medium text-work-blue">Current Role</p>
            <p className="mt-1 font-display text-sm font-semibold text-ink sm:mt-1.5 sm:text-base">
              Tata Consultancy Services (TCS)
            </p>
            <p className="mt-0.5 text-xs text-muted">System Engineer · Java Backend</p>
          </div>

          <div className="py-3.5 sm:py-5 sm:px-6">
            <p className="font-mono text-xs font-medium text-work-coral">Postgraduate Research</p>
            <p className="mt-1 font-display text-sm font-semibold text-ink sm:mt-1.5 sm:text-base">
              M.Tech in Computer Science &amp; Engg.
            </p>
            <p className="mt-0.5 text-xs text-muted">Pursuing · Adversarial Medical AI</p>
          </div>

          <div className="py-3.5 sm:py-5 sm:pl-6">
            <p className="font-mono text-xs font-medium text-work-teal">Freelancing</p>
            <p className="mt-1 font-display text-sm font-semibold text-ink sm:mt-1.5 sm:text-base">
              Custom Software &amp; AI Solutions
            </p>
            <p className="mt-0.5 text-xs text-muted">Websites · REST APIs · RAG Prototypes</p>
          </div>
        </div>
      </div>

      {/* Subtle Marquee Divider Ribbon */}
      <div
        aria-hidden="true"
        className="relative w-full overflow-hidden border-y border-hairline bg-surface/55 py-3"
      >
        <div className="animate-marquee flex items-center gap-8 font-mono text-xs tracking-wide text-muted">
          {[...HERO_MARQUEE_ITEMS, ...HERO_MARQUEE_ITEMS].map((label, idx) => (
            <span key={idx} className="inline-flex items-center gap-8 whitespace-nowrap">
              <span>{label}</span>
              <span className={MARQUEE_SLASH_COLORS[idx % MARQUEE_SLASH_COLORS.length]}>/</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

interface MatchboxShowcaseSectionProps {
  onInquire: (subject: string) => void;
}

export function MatchboxShowcaseSection({
  onInquire,
}: MatchboxShowcaseSectionProps) {
  const items: MatchboxItem[] = useMemo(
    () => [
      {
        src: '/src/assets/images/project_clinical_rag_1796605857523.jpg',
        alt: 'Clinical Guidelines Q&A Assistant using RAG architecture',
        title: 'Clinical RAG',
        detail: 'Applied AI · FastAPI',
        href: '#projects',
        tint: '#80b3ad',
      },
      {
        src: '/src/assets/images/project_network_traffic_1796605858688.jpg',
        alt: 'Encrypted Network Traffic Classification flow pipeline',
        title: 'Traffic ML',
        detail: 'Flow Classification',
        href: '#projects',
        tint: '#f48c68',
      },
      {
        src: KEYSTROKE_SVG_COVER,
        alt: 'Keystroke Dynamics Behavioral Biometrics Authentication',
        title: 'Keystroke Auth',
        detail: 'Behavioral Biometrics',
        href: '#projects',
        tint: '#3c9bf2',
      },
      {
        src: NLP_MODERATION_SVG_COVER,
        alt: 'Toxic Comments Multi-Label NLP Detection Pipeline',
        title: 'Toxicity NLP',
        detail: 'Multi-Label Classification',
        href: '#projects',
        tint: '#7a60f9',
      },
      {
        src: '/src/assets/images/research_brain_mri_hybrid_1796605858812.jpg',
        alt: 'Brain Tumor Classification Hybrid CNN-Transformer M.Tech Research',
        title: 'CNN-ViT MRI',
        detail: 'M.Tech Research',
        href: '#experience',
        tint: '#27272A',
      },
      {
        src: FREELANCE_MATCHBOX_COVER,
        alt: 'Custom Freelancing Software Builds and Consulting',
        title: 'Freelance',
        detail: 'Custom Software Builds',
        href: '#contact',
        tint: '#5f948e',
      },
    ],
    [],
  );

  const table = '#F1F1F3';
  const ink = '#09090B';

  const handleSelect = (item: MatchboxItem) => {
    if (item.href === '#contact') {
      onInquire('Custom Freelance Software Project Inquiry');
      return;
    }
    const targetId = (item.href ?? '#projects').replace('#', '');
    navigateToSection(targetId, item.title);
  };

  return (
    <section
      aria-label="Interactive Matchbox Showcase"
      className="relative border-t border-hairline bg-canvas py-16 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div
          data-anim="reveal-section"
          className="mb-10 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-wider text-work-blue">Tactile Gallery</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.08] tracking-tight text-ink">
              Matchbox <KeywordHighlight tone="blue" variant="sweep">Project Archive</KeywordHighlight>
            </h2>
          </div>
          <p className="max-w-sm text-sm text-muted">
            Click a neighbouring sleeve, swipe, or use arrow keys—each tray slides open to reveal
            the system architecture inside.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-hairline shadow-2xl">
          <MatchboxCarousel
            items={items}
            table={table}
            ink={ink}
            view="angle"
            interval={4.5}
            label="Ch. Sai Prakash project archive"
            onItemSelect={handleSelect}
          />
        </div>
      </div>
    </section>
  );
}
