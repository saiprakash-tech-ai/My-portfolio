import type React from 'react';
import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  Briefcase,
  Code2,
  Cpu,
  Database,
  Layers,
  Sparkles,
  Terminal,
  Wrench,
  Zap,
} from 'lucide-react';
import {
  motion,
  useInView,
  useReducedMotion,
  useSpring,
  type Variants,
} from 'motion/react';

export type AboutAccentTone = 'teal' | 'coral' | 'blue' | 'indigo';

export interface AboutPillarItem {
  icon: React.ReactNode;
  secondaryIcon?: React.ReactNode;
  title: string;
  description: string;
  position: 'left' | 'right';
  tone?: AboutAccentTone;
}

export interface AboutStatItem {
  icon: React.ReactNode;
  value: number;
  label: string;
  suffix?: string;
  tone?: AboutAccentTone;
}

export interface AboutUsSectionProps {
  id?: string;
  headingId?: string;
  eyebrow?: string;
  title?: string;
  lead?: string;
  pillars?: AboutPillarItem[];
  centerImage?: string;
  centerImageAlt?: string;
  centerCaption?: string;
  centerCtaLabel?: string;
  onCenterCtaClick?: () => void;
  stats?: AboutStatItem[];
  ctaTitle?: string;
  ctaDescription?: string;
  ctaButtonLabel?: string;
  onCtaClick?: () => void;
  className?: string;
}

const TONE_STYLES: Record<
  AboutAccentTone,
  {
    iconBg: string;
    iconText: string;
    hoverTitle: string;
    accentBar: string;
  }
> = {
  teal: {
    iconBg: 'bg-work-teal/12 group-hover:bg-work-teal/20',
    iconText: 'text-work-teal',
    hoverTitle: 'group-hover:text-work-teal',
    accentBar: 'bg-work-teal',
  },
  coral: {
    iconBg: 'bg-work-coral/12 group-hover:bg-work-coral/20',
    iconText: 'text-work-coral',
    hoverTitle: 'group-hover:text-work-coral',
    accentBar: 'bg-work-coral',
  },
  blue: {
    iconBg: 'bg-work-blue/12 group-hover:bg-work-blue/20',
    iconText: 'text-work-blue',
    hoverTitle: 'group-hover:text-work-blue',
    accentBar: 'bg-work-blue',
  },
  indigo: {
    iconBg: 'bg-work-indigo/12 group-hover:bg-work-indigo/20',
    iconText: 'text-work-indigo',
    hoverTitle: 'group-hover:text-work-indigo',
    accentBar: 'bg-work-indigo',
  },
};

const DEFAULT_PILLARS: AboutPillarItem[] = [
  {
    icon: <Terminal className="h-5 w-5" />,
    secondaryIcon: <Sparkles className="h-3.5 w-3.5" />,
    title: 'Enterprise Java Backend',
    description:
      'Production-grade Java and Java EE services, Oracle SQL integrity, and dependable CI/CD delivery.',
    position: 'left',
    tone: 'blue',
  },
  {
    icon: <Cpu className="h-5 w-5" />,
    secondaryIcon: <Zap className="h-3.5 w-3.5" />,
    title: 'Applied AI & RAG',
    description:
      'Retrieval-augmented architectures, grounded LLM workflows, and disciplined machine learning pipelines.',
    position: 'left',
    tone: 'teal',
  },
  {
    icon: <Database className="h-5 w-5" />,
    title: 'System Boundaries',
    description:
      'Clear problem formulation, measurable reliability under edge cases, and maintainable service contracts.',
    position: 'left',
    tone: 'indigo',
  },
  {
    icon: <Layers className="h-5 w-5" />,
    title: 'M.Tech Research',
    description:
      'Investigating adversarial robustness of Hybrid CNN-Transformer models for medical MRI classification.',
    position: 'right',
    tone: 'coral',
  },
  {
    icon: <Code2 className="h-5 w-5" />,
    title: 'Custom Freelancing',
    description:
      'Tailored backend APIs, modern React & TypeScript interfaces, and domain-grounded AI prototypes.',
    position: 'right',
    tone: 'teal',
  },
  {
    icon: <Wrench className="h-5 w-5" />,
    title: 'Iterative Craft',
    description:
      'Transparent milestones, reproducible environments, and clean source handover built to last.',
    position: 'right',
    tone: 'blue',
  },
];

const DEFAULT_STATS: AboutStatItem[] = [
  {
    icon: <Layers className="h-5 w-5" />,
    value: 5,
    label: 'Featured Systems',
    suffix: '',
    tone: 'blue',
  },
  {
    icon: <Award className="h-5 w-5" />,
    value: 14,
    label: 'Demonstrated Skills',
    suffix: '',
    tone: 'teal',
  },
  {
    icon: <Briefcase className="h-5 w-5" />,
    value: 4,
    label: 'Freelance Tracks',
    suffix: '',
    tone: 'coral',
  },
  {
    icon: <Code2 className="h-5 w-5" />,
    value: 5,
    label: 'Technical Domains',
    suffix: '',
    tone: 'indigo',
  },
];

export function AboutUsSection({
  id,
  headingId = 'about-heading',
  eyebrow = '01. About & Capabilities',
  title = 'Engineering Systems With Clarity',
  lead = 'Bridging disciplined enterprise Java engineering, custom freelance software delivery, and rigorous machine learning research.',
  pillars = DEFAULT_PILLARS,
  centerImage = '/src/assets/images/research_brain_mri_hybrid_1796605858812.jpg',
  centerImageAlt = 'Engineering architecture visual',
  centerCaption = 'System Architecture & Research Craft',
  centerCtaLabel = 'Explore Selected Work',
  onCenterCtaClick,
  stats = DEFAULT_STATS,
  ctaTitle = 'Ready to build a reliable system?',
  ctaDescription = 'Available for selective custom freelance software builds, backend APIs, and applied AI prototypes.',
  ctaButtonLabel = 'Get in Touch',
  onCtaClick,
  className = '',
}: AboutUsSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [imgError, setImgError] = useState(false);

  const isInView = useInView(sectionRef, { once: true, amount: 0.08 });
  const isStatsInView = useInView(statsRef, { once: true, amount: 0.2 });

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.06,
        delayChildren: prefersReducedMotion ? 0 : 0.04,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { y: prefersReducedMotion ? 0 : 14, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: prefersReducedMotion ? 0.01 : 0.38,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  const leftPillars = pillars.filter((item) => item.position === 'left');
  const rightPillars = pillars.filter((item) => item.position === 'right');

  const handleDefaultCenterClick = () => {
    if (onCenterCtaClick) {
      onCenterCtaClick();
      return;
    }
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleDefaultCtaClick = () => {
    if (onCtaClick) {
      onCtaClick();
      return;
    }
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div id={id} ref={sectionRef} className={`relative w-full text-ink ${className}`}>
      <motion.div
        className="relative z-10 mx-auto max-w-6xl"
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        variants={containerVariants}
      >
        {/* Editorial Centered Header */}
        <motion.div className="mb-8 flex flex-col items-center text-center sm:mb-10" variants={itemVariants}>
          <span className="mb-3 inline-flex items-center gap-2 font-mono text-xs tracking-wider text-work-blue">
            <Zap className="h-3.5 w-3.5 text-work-teal" aria-hidden="true" />
            {eyebrow}
          </span>
          <h2
            id={headingId}
            className="max-w-3xl font-display text-2xl font-bold leading-[1.1] tracking-tight text-ink sm:text-4xl lg:text-5xl"
          >
            {title}
          </h2>
          <motion.div
            className="mt-4 h-[2px] w-24 origin-center rounded-full bg-gradient-to-r from-work-teal via-work-blue to-work-coral"
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.01 : 0.55, delay: 0.12 }}
          />
        </motion.div>

        <motion.p
          className="mx-auto mb-12 max-w-2xl text-center text-sm leading-relaxed text-muted sm:mb-14 sm:text-base"
          variants={itemVariants}
        >
          {lead}
        </motion.p>

        {/* Signature 3-Column Editorial Showcase */}
        <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-3 lg:gap-8">
          {/* Left Column Pillars */}
          <div className="space-y-8 sm:space-y-9">
            {leftPillars.map((pillar) => (
              <PillarItem
                key={`left-${pillar.title}`}
                pillar={pillar}
                variants={itemVariants}
              />
            ))}
          </div>

          {/* Center Framed Visual Showcase */}
          <div className="order-first mb-2 flex items-center justify-center px-3 lg:order-none lg:mb-0 lg:px-2">
            <motion.div className="relative w-full max-w-[290px] sm:max-w-[320px]" variants={itemVariants}>
              {/* Offset architectural border frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-2.5 z-0 rounded-2xl border-2 border-work-teal/35"
              />

              <div className="group relative z-10 overflow-hidden rounded-xl border border-hairline bg-surface shadow-xl">
                {!imgError ? (
                  <img
                    src={centerImage}
                    alt={centerImageAlt}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="aspect-[4/5] w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex aspect-[4/5] w-full flex-col items-center justify-center bg-surface-elevated p-8 text-center">
                    <span className="font-display text-5xl font-bold tracking-tight text-ink">
                      SP
                    </span>
                    <span className="mt-2 font-mono text-xs text-work-teal">{centerCaption}</span>
                  </div>
                )}

                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#09090B]/92 via-[#09090B]/35 to-transparent p-4 sm:p-5">
                  <p className="mb-3 font-mono text-[11px] tracking-wide text-work-teal">
                    {centerCaption}
                  </p>
                  <button
                    type="button"
                    onClick={handleDefaultCenterClick}
                    className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg bg-[#FAFAFA] px-4 py-2.5 text-xs font-semibold text-[#09090B] shadow-lg transition-transform duration-200 hover:-translate-y-0.5 hover:bg-white active:scale-[0.99]"
                  >
                    <span>{centerCtaLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column Pillars */}
          <div className="space-y-8 sm:space-y-9">
            {rightPillars.map((pillar) => (
              <PillarItem
                key={`right-${pillar.title}`}
                pillar={pillar}
                variants={itemVariants}
              />
            ))}
          </div>
        </div>

        {/* Verified Highlights & Counters Row */}
        <motion.div
          ref={statsRef}
          className="mt-14 grid grid-cols-2 gap-4 sm:mt-16 sm:gap-5 lg:grid-cols-4"
          initial="hidden"
          animate={isStatsInView ? 'visible' : 'hidden'}
          variants={containerVariants}
        >
          {stats.map((stat) => (
            <StatCounter
              key={stat.label}
              icon={stat.icon}
              value={stat.value}
              label={stat.label}
              suffix={stat.suffix ?? ''}
              tone={stat.tone ?? 'blue'}
              inView={isStatsInView}
              reducedMotion={Boolean(prefersReducedMotion)}
            />
          ))}
        </motion.div>

        {/* Bottom Editorial CTA Banner */}
        <div className="surface-card mt-12 flex flex-col items-start justify-between gap-5 rounded-2xl p-6 sm:mt-14 sm:p-8 md:flex-row md:items-center">
          <div className="max-w-xl">
            <h3 className="font-display text-lg font-semibold tracking-tight text-ink sm:text-2xl">
              {ctaTitle}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">{ctaDescription}</p>
          </div>
          <button
            type="button"
            onClick={handleDefaultCtaClick}
            className="btn-primary-sheen inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold whitespace-nowrap active:scale-[0.98] sm:w-auto"
          >
            <span>{ctaButtonLabel}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </motion.div>
    </div>
  );
}

interface PillarItemProps {
  pillar: AboutPillarItem;
  variants: Variants;
}

function PillarItem({ pillar, variants }: PillarItemProps) {
  const tone = TONE_STYLES[pillar.tone ?? 'blue'];

  return (
    <motion.div className="group flex flex-col" variants={variants}>
      <div className="mb-2 flex items-center gap-3.5">
        <div
          className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-hairline transition-colors duration-200 sm:h-11 sm:w-11 ${tone.iconBg} ${tone.iconText}`}
        >
          {pillar.icon}
          {pillar.secondaryIcon ? (
            <span
              className="absolute -right-1 -top-1 rounded-full bg-surface p-0.5 text-ink/80"
              aria-hidden="true"
            >
              {pillar.secondaryIcon}
            </span>
          ) : null}
        </div>
        <h3
          className={`font-display text-base font-semibold tracking-tight text-ink transition-colors duration-200 sm:text-lg ${tone.hoverTitle}`}
        >
          {pillar.title}
        </h3>
      </div>

      <p className="pl-[54px] text-xs leading-relaxed text-muted sm:pl-[58px] sm:text-sm">
        {pillar.description}
      </p>
    </motion.div>
  );
}

interface StatCounterProps {
  icon: React.ReactNode;
  value: number;
  label: string;
  suffix: string;
  tone: AboutAccentTone;
  inView: boolean;
  reducedMotion: boolean;
}

function StatCounter({
  icon,
  value,
  label,
  suffix,
  tone,
  inView,
  reducedMotion,
}: StatCounterProps) {
  const styles = TONE_STYLES[tone];
  const springValue = useSpring(0, { stiffness: 70, damping: 18 });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reducedMotion) {
      setDisplayValue(value);
      return;
    }
    springValue.set(value);
  }, [inView, value, springValue, reducedMotion]);

  useEffect(() => {
    if (reducedMotion) return;
    const unsubscribe = springValue.on('change', (latest) => {
      setDisplayValue(Math.round(latest));
    });
    return unsubscribe;
  }, [springValue, reducedMotion]);

  return (
    <motion.div
      className="surface-card group flex flex-col items-center rounded-2xl p-4 text-center sm:p-6"
      variants={{
        hidden: { opacity: 0, y: reducedMotion ? 0 : 12 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: reducedMotion ? 0.01 : 0.35,
            ease: [0.16, 1, 0.3, 1],
          },
        },
      }}
    >
      <div
        className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-hairline transition-colors duration-200 sm:mb-4 sm:h-12 sm:w-12 ${styles.iconBg} ${styles.iconText}`}
      >
        {icon}
      </div>

      <div className="flex items-baseline font-display text-2xl font-bold tracking-tight text-ink tabular-nums sm:text-4xl">
        <span>{displayValue}</span>
        {suffix ? <span className={`ml-0.5 ${styles.iconText}`}>{suffix}</span> : null}
      </div>

      <p className="mt-1 text-xs font-medium text-muted sm:text-sm">{label}</p>

      <div
        className={`mt-3 h-[2px] w-10 rounded-full opacity-75 transition-all duration-300 group-hover:w-16 group-hover:opacity-100 sm:mt-4 ${styles.accentBar}`}
      />
    </motion.div>
  );
}

export default AboutUsSection;
