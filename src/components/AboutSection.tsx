import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  Award,
  Briefcase,
  Code2,
  Compass,
  Cpu,
  Database,
  FlaskConical,
  GitBranch,
  Layers,
  ShieldCheck,
  Sparkles,
  Terminal,
  Zap,
} from 'lucide-react';
import {
  AboutUsSection,
  type AboutPillarItem,
  type AboutStatItem,
} from '@/components/ui/about-us-section';
import { MOTION_EXPO_OUT, navigateToSection } from '../animations/gsapAnimations';
import { AnimatedCounter, KeywordHighlight } from '../animations/MotionPrimitives';
import { PORTFOLIO_CONFIG } from '../config/portfolioData';
import { usePrefersReducedMotion } from '../hooks/usePortfolioHooks';
import type { SkillMasteryStatus } from '../types/portfolio';

function getDomainIcon(categoryId: string) {
  const lower = categoryId.toLowerCase();
  if (lower.includes('ai') || lower.includes('ml')) return Cpu;
  if (lower.includes('data') || lower.includes('db') || lower.includes('sql')) return Database;
  if (lower.includes('research')) return FlaskConical;
  if (lower.includes('tool') || lower.includes('cloud') || lower.includes('dev')) return GitBranch;
  if (lower.includes('web') || lower.includes('front')) return Code2;
  return Terminal;
}

function getDomainAccentClass(categoryId: string): string {
  const lower = categoryId.toLowerCase();
  if (lower.includes('ai') || lower.includes('ml') || lower.includes('data')) {
    return 'text-work-teal';
  }
  if (lower.includes('research') || lower.includes('cloud') || lower.includes('tool')) {
    return 'text-work-coral';
  }
  if (lower.includes('web') || lower.includes('front')) {
    return 'text-work-indigo';
  }
  return 'text-work-blue';
}

interface AboutSectionProps {
  onInquire?: (subject: string) => void;
}

export function AboutSection({ onInquire }: AboutSectionProps) {
  const { profile, skillCategories, projects, freelancing } = PORTFOLIO_CONFIG;
  const reducedMotion = usePrefersReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | SkillMasteryStatus>('all');

  const visibleCategories = useMemo(() => {
    return skillCategories
      .filter((cat) => selectedCategory === 'all' || cat.id === selectedCategory)
      .map((cat) => ({
        ...cat,
        skills: cat.skills.filter(
          (skill) => statusFilter === 'all' || skill.status === statusFilter,
        ),
      }))
      .filter((cat) => cat.skills.length > 0);
  }, [skillCategories, selectedCategory, statusFilter]);

  const pillars: AboutPillarItem[] = useMemo(
    () => [
      {
        icon: <Terminal className="h-5 w-5" />,
        secondaryIcon: <Sparkles className="h-3.5 w-3.5 text-work-blue" />,
        title: 'Enterprise Java Backend',
        description:
          'Java and Java EE application modules, Oracle SQL integrity, structured XML integrations, and CI/CD reliability at Tata Consultancy Services (TCS).',
        position: 'left',
        tone: 'blue',
      },
      {
        icon: <ShieldCheck className="h-5 w-5" />,
        title: 'Engineering Philosophy',
        description: profile.philosophy,
        position: 'left',
        tone: 'indigo',
      },
      {
        icon: <Cpu className="h-5 w-5" />,
        secondaryIcon: <Zap className="h-3.5 w-3.5 text-work-teal" />,
        title: 'Applied AI & RAG',
        description:
          'Retrieval-augmented knowledge assistants, supervised encrypted flow classification, behavioral biometrics, and multi-label NLP pipelines.',
        position: 'left',
        tone: 'teal',
      },
      {
        icon: <FlaskConical className="h-5 w-5" />,
        title: 'Ongoing M.Tech Research',
        description:
          'Investigating adversarial robustness of Hybrid CNN-Transformer models for MRI brain tumor classification across multi-attack regimes.',
        position: 'right',
        tone: 'coral',
      },
      {
        icon: <Compass className="h-5 w-5" />,
        title: 'Current Focus & Learning',
        description: profile.learningJourney,
        position: 'right',
        tone: 'blue',
      },
      {
        icon: <Code2 className="h-5 w-5" />,
        title: 'Direction & Freelancing',
        description: profile.careerGoals,
        position: 'right',
        tone: 'teal',
      },
    ],
    [profile.philosophy, profile.learningJourney, profile.careerGoals],
  );

  const stats: AboutStatItem[] = useMemo(() => {
    const demonstratedSkillsCount = skillCategories
      .flatMap((cat) => cat.skills)
      .filter((skill) => skill.status === 'demonstrated').length;

    return [
      {
        icon: <Layers className="h-5 w-5" />,
        value: projects.length,
        label: 'Featured Systems',
        tone: 'blue',
      },
      {
        icon: <Award className="h-5 w-5" />,
        value: demonstratedSkillsCount,
        label: 'Demonstrated Skills',
        tone: 'teal',
      },
      {
        icon: <Briefcase className="h-5 w-5" />,
        value: freelancing.services.length,
        label: 'Freelance Tracks',
        tone: 'coral',
      },
      {
        icon: <Code2 className="h-5 w-5" />,
        value: skillCategories.length,
        label: 'Technical Domains',
        tone: 'indigo',
      },
    ];
  }, [projects.length, skillCategories, freelancing.services.length]);

  const marqueeSkills = useMemo(() => {
    const flat = skillCategories.flatMap((cat) =>
      cat.skills.map((skill) => ({
        name: skill.name,
        categoryId: cat.id,
        status: skill.status,
      })),
    );
    const midpoint = Math.ceil(flat.length / 2);
    return {
      rowA: flat.slice(0, midpoint),
      rowB: flat.slice(midpoint),
    };
  }, [skillCategories]);

  const handleExploreWork = () => {
    navigateToSection('projects', 'Projects');
  };

  const handleContactCta = () => {
    if (onInquire) {
      onInquire('Custom Software or Collaboration Inquiry');
      return;
    }
    navigateToSection('contact', 'Contact');
  };

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative py-16 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* 3-Column Editorial About Showcase + Verified Counters + CTA */}
        <AboutUsSection
          headingId="about-heading"
          eyebrow="01. About & Capabilities"
          title={profile.aboutLead}
          lead={profile.summary}
          pillars={pillars}
          centerImage={
            profile.portraitImage ??
            '/src/assets/images/project_clinical_rag_1796605857523.jpg'
          }
          centerImageAlt={
            profile.portraitImage
              ? profile.portraitAlt
              : 'Applied AI and enterprise system architecture visual'
          }
          centerCaption={`${profile.fullName} · TCS & M.Tech CSE`}
          centerCtaLabel="Explore Selected Work"
          onCenterCtaClick={handleExploreWork}
          stats={stats}
          ctaTitle="Ready to build a reliable system?"
          ctaDescription={freelancing.availabilityNote}
          ctaButtonLabel="Start a Conversation"
          onCtaClick={handleContactCta}
        />

        {/* Interactive Technical Stack Matrix (Verified Demonstrated vs. Learning) */}
        <div data-anim="reveal-section" className="mt-16 border-t border-hairline pt-14">
          <div className="surface-card rounded-2xl p-6 sm:p-8">
            <div className="flex flex-col gap-4 border-b border-hairline pb-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-xs tracking-wider text-work-teal">
                  Verified Capabilities Matrix
                </p>
                <h3 className="mt-1.5 font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                  <KeywordHighlight tone="teal" variant="underline">
                    Technical Stack
                  </KeywordHighlight>
                </h3>
                <p className="mt-1 text-xs text-muted">
                  Honest separation between demonstrated foundations and active exploration.
                </p>
              </div>

              {/* Mastery Filter Control */}
              <div
                role="group"
                aria-label="Filter skills by familiarity"
                className="inline-flex w-fit items-center gap-1 rounded-lg border border-hairline bg-canvas p-1"
              >
                {(
                  [
                    { id: 'all', label: 'All' },
                    { id: 'demonstrated', label: 'Demonstrated' },
                    { id: 'learning', label: 'Learning' },
                  ] as const
                ).map((tab) => {
                  const active = statusFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setStatusFilter(tab.id)}
                      className={`min-h-[34px] rounded-md px-3 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                        active
                          ? 'bg-primary font-semibold text-primary-foreground'
                          : 'text-muted hover:text-ink'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Infinite Dual-Row Skill Icon Marquee (GPU-composited, pauses on hover) */}
            <div
              aria-label="Scrolling overview of core technical skills"
              className="relative mt-5 overflow-hidden rounded-xl border border-hairline bg-canvas/70 py-3.5"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-canvas to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-canvas to-transparent"
              />
              <div className="space-y-2.5">
                <div className="animate-marquee flex items-center gap-2.5">
                  {[...marqueeSkills.rowA, ...marqueeSkills.rowA].map((item, idx) => {
                    const Icon = getDomainIcon(item.categoryId);
                    const accent = getDomainAccentClass(item.categoryId);
                    return (
                      <span
                        key={`row-a-${item.name}-${idx}`}
                        className="inline-flex items-center gap-2 rounded-lg border border-hairline bg-surface px-3 py-1.5 font-mono text-xs text-ink whitespace-nowrap"
                      >
                        <Icon className={`h-3.5 w-3.5 shrink-0 ${accent}`} aria-hidden="true" />
                        <span>{item.name}</span>
                      </span>
                    );
                  })}
                </div>
                <div className="animate-marquee-reverse flex items-center gap-2.5">
                  {[...marqueeSkills.rowB, ...marqueeSkills.rowB].map((item, idx) => {
                    const Icon = getDomainIcon(item.categoryId);
                    const accent = getDomainAccentClass(item.categoryId);
                    return (
                      <span
                        key={`row-b-${item.name}-${idx}`}
                        className="inline-flex items-center gap-2 rounded-lg border border-hairline bg-surface px-3 py-1.5 font-mono text-xs text-ink whitespace-nowrap"
                      >
                        <Icon className={`h-3.5 w-3.5 shrink-0 ${accent}`} aria-hidden="true" />
                        <span>{item.name}</span>
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Domain Filter Bar */}
            <div
              role="tablist"
              aria-label="Skill domains"
              className="mt-4 flex flex-wrap items-center gap-1.5"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedCategory === 'all'}
                onClick={() => setSelectedCategory('all')}
                className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                  selectedCategory === 'all'
                    ? 'bg-primary font-semibold text-primary-foreground'
                    : 'border border-hairline bg-canvas text-muted hover:border-work-blue/50 hover:text-ink'
                }`}
              >
                All Domains
              </button>
              {skillCategories.map((cat) => {
                const active = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-primary font-semibold text-primary-foreground'
                        : 'border border-hairline bg-canvas text-muted hover:border-work-teal/50 hover:text-ink'
                    }`}
                  >
                    {cat.name}
                  </button>
                );
              })}
            </div>

            {/* Clean Hairline Skill Groups */}
            <div className="mt-6 grid grid-cols-1 gap-x-10 gap-y-8 lg:grid-cols-2">
              {visibleCategories.map((category) => (
                <div key={category.id}>
                  <div className="mb-2.5 flex items-baseline justify-between gap-4">
                    <h4
                      className={`font-mono text-xs font-semibold ${getDomainAccentClass(category.id)}`}
                    >
                      {category.name}
                    </h4>
                    <span className="font-mono text-[11px] text-muted tabular-nums">
                      <AnimatedCounter value={category.skills.length} reducedMotion={reducedMotion} /> skills
                    </span>
                  </div>

                  <ul className="divide-y divide-hairline border-t border-hairline">
                    {category.skills.map((skill, skillIdx) => {
                      const isDemonstrated = skill.status === 'demonstrated';
                      return (
                        <li key={skill.name} className="group py-3">
                          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                            <div className="min-w-0">
                              <span className="text-sm font-semibold text-ink">
                                {skill.name}
                              </span>
                              <span className="mx-2 hidden text-hairline sm:inline">·</span>
                              <span className="block text-xs text-muted sm:inline">
                                {skill.context}
                              </span>
                            </div>
                            <span
                              className={`shrink-0 font-mono text-[11px] font-medium whitespace-nowrap ${
                                isDemonstrated ? 'text-work-teal' : 'text-work-coral'
                              }`}
                            >
                              {isDemonstrated ? 'Demonstrated' : 'Learning'}
                            </span>
                          </div>
                          {/* Qualitative animated mastery sweep bar (no fabricated numeric percentages) */}
                          <div
                            aria-hidden="true"
                            className="mt-2 h-[2px] w-full overflow-hidden rounded-full bg-hairline/70"
                          >
                            <motion.div
                              initial={{ scaleX: 0 }}
                              whileInView={{ scaleX: isDemonstrated ? 1 : 0.48 }}
                              viewport={{ once: true, amount: 'some' }}
                              transition={{
                                duration: 0.72,
                                delay: Math.min(skillIdx * 0.04, 0.24),
                                ease: MOTION_EXPO_OUT,
                              }}
                              className={`h-full w-full origin-left rounded-full ${
                                isDemonstrated ? 'bg-[#80b3ad]' : 'bg-[#f48c68]'
                              }`}
                            />
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>

            {/* Core Interests Footer Line */}
            <div className="mt-8 flex flex-col gap-2 border-t border-hairline pt-5 sm:flex-row sm:items-center sm:justify-between">
              <span className="font-mono text-xs text-work-blue">Core Interests</span>
              <p className="text-xs leading-relaxed text-ink/90 sm:text-right sm:text-sm">
                {profile.technicalInterests.join(' · ')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
