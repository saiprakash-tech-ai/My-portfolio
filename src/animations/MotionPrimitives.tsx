import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from 'motion/react';
import { MOTION_EXPO_OUT } from './gsapAnimations';

/* -------------------------------------------------------------------------- */
/* 1. KeywordHighlight — Animated underline or soft color sweep on scroll      */
/* -------------------------------------------------------------------------- */

type HighlightTone = 'teal' | 'coral' | 'blue' | 'indigo';

const TONE_MAP: Record<HighlightTone, { line: string; sweep: string }> = {
  teal: { line: 'bg-[#80b3ad]', sweep: 'bg-[#80b3ad]/22' },
  coral: { line: 'bg-[#f48c68]', sweep: 'bg-[#f48c68]/22' },
  blue: { line: 'bg-[#3c9bf2]', sweep: 'bg-[#3c9bf2]/20' },
  indigo: { line: 'bg-[#7a60f9]', sweep: 'bg-[#7a60f9]/18' },
};

interface KeywordHighlightProps {
  children: React.ReactNode;
  tone?: HighlightTone;
  variant?: 'underline' | 'sweep';
  className?: string;
}

export const KeywordHighlight: React.FC<KeywordHighlightProps> = ({
  children,
  tone = 'teal',
  variant = 'underline',
  className = '',
}) => {
  const colors = TONE_MAP[tone];

  return (
    <span className={`relative inline-block ${className}`}>
      {variant === 'sweep' && (
        <motion.span
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.72, delay: 0.14, ease: MOTION_EXPO_OUT }}
          className={`absolute inset-x-[-3px] bottom-[0.06em] h-[0.42em] origin-left rounded-sm will-change-transform ${colors.sweep}`}
        />
      )}
      <span className="relative z-[1]">{children}</span>
      {variant === 'underline' && (
        <motion.span
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.75, delay: 0.18, ease: MOTION_EXPO_OUT }}
          className={`absolute left-0 right-0 -bottom-[2px] h-[2.5px] origin-left rounded-full will-change-transform ${colors.line}`}
        />
      )}
    </span>
  );
};

/* -------------------------------------------------------------------------- */
/* 2. AnimatedCounter — Smooth scroll-triggered count-up for numeric stats     */
/* -------------------------------------------------------------------------- */

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  className?: string;
  reducedMotion?: boolean;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  value,
  suffix = '',
  className = '',
  reducedMotion = false,
}) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 'some' });
  const spring = useSpring(reducedMotion ? value : 0, {
    stiffness: 90,
    damping: 20,
    mass: 0.6,
  });
  const [display, setDisplay] = useState(reducedMotion ? value : 0);

  useEffect(() => {
    if (reducedMotion) {
      setDisplay(value);
      return;
    }
    if (inView) {
      spring.set(value);
    }
  }, [inView, value, reducedMotion, spring]);

  useEffect(() => {
    if (reducedMotion) return;
    return spring.on('change', (latest) => {
      setDisplay(Math.round(latest));
    });
  }, [spring, reducedMotion]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {display}
      {suffix}
    </span>
  );
};

/* -------------------------------------------------------------------------- */
/* 3. SectionTransitionOverlay — Smooth fade/slide section jump transition     */
/* -------------------------------------------------------------------------- */

interface SectionTransitionOverlayProps {
  activeLabel: string | null;
}

export const SectionTransitionOverlay: React.FC<SectionTransitionOverlayProps> = ({
  activeLabel,
}) => {
  return (
    <AnimatePresence>
      {activeLabel && (
        <motion.div
          key={activeLabel}
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24, ease: MOTION_EXPO_OUT }}
          className="fixed inset-0 z-[85] pointer-events-none flex items-center justify-center"
        >
          <motion.div
            initial={{ y: 14, opacity: 0, scale: 0.96 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -12, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.26, ease: MOTION_EXPO_OUT }}
            className="px-4 py-2 rounded-full bg-white/95 text-[#09090B] border border-black/10 shadow-[0_14px_38px_rgba(9,9,11,0.12)] flex items-center gap-2.5 will-change-transform"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#2F6F68]" />
            <span className="font-mono text-[10px] uppercase tracking-[0.22em]">
              {activeLabel}
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/* -------------------------------------------------------------------------- */
/* 4. TiltProjectCard — Motion 3D tilt, cursor-following glow & smooth lift    */
/* -------------------------------------------------------------------------- */

interface TiltProjectCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  liftY?: number;
  glowColor?: string;
  disabled?: boolean;
  onClick?: () => void;
  onKeyDown?: (e: React.KeyboardEvent<HTMLElement>) => void;
  role?: string;
  tabIndex?: number;
  ariaLabel?: string;
  dataCursor?: string;
}

export const TiltProjectCard: React.FC<TiltProjectCardProps> = ({
  children,
  className = '',
  maxTilt = 6,
  liftY = -6,
  glowColor = 'rgba(255, 255, 255, 0.22)',
  disabled = false,
  onClick,
  onKeyDown,
  role,
  tabIndex,
  ariaLabel,
  dataCursor = 'project',
}) => {
  const cardRef = useRef<HTMLElement | null>(null);
  const [hovered, setHovered] = useState(false);

  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);
  const translateYRaw = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);

  const rotateX = useSpring(rotateXRaw, { stiffness: 260, damping: 24, mass: 0.5 });
  const rotateY = useSpring(rotateYRaw, { stiffness: 260, damping: 24, mass: 0.5 });
  const y = useSpring(translateYRaw, { stiffness: 280, damping: 24, mass: 0.45 });

  const glareBackground = useMotionTemplate`radial-gradient(400px circle at ${glareX}% ${glareY}%, ${glowColor}, transparent 66%)`;

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (disabled || e.pointerType !== 'mouse') return;
    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    rotateXRaw.set((0.5 - py) * maxTilt * 2);
    rotateYRaw.set((px - 0.5) * maxTilt * 2);
    glareX.set(px * 100);
    glareY.set(py * 100);
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse' || disabled) return;
    setHovered(true);
    translateYRaw.set(liftY);
  };

  const handlePointerLeave = () => {
    setHovered(false);
    rotateXRaw.set(0);
    rotateYRaw.set(0);
    translateYRaw.set(0);
  };

  return (
    <motion.article
      ref={cardRef}
      data-cursor={dataCursor}
      data-anim="stagger-item"
      role={role}
      tabIndex={tabIndex}
      aria-label={ariaLabel}
      onClick={onClick}
      onKeyDown={onKeyDown}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transformPerspective: 1000,
        rotateX: disabled ? 0 : rotateX,
        rotateY: disabled ? 0 : rotateY,
        y: disabled ? 0 : y,
      }}
      className={`relative will-change-transform ${className}`}
    >
      {children}
      {/* Cursor-following glow overlay (opacity-only transition) */}
      {!disabled && (
        <motion.div
          aria-hidden="true"
          style={{ background: glareBackground }}
          className={`pointer-events-none absolute inset-0 rounded-[inherit] z-20 transition-opacity duration-300 ${
            hovered ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </motion.article>
  );
};

export const TiltInteractiveCard = TiltProjectCard;
