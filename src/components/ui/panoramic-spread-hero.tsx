"use client";

import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  type MotionValue,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export interface PanoramicGalleryImage {
  src: string;
  alt: string;
  caption?: string;
}

export const DEFAULT_PANORAMIC_IMAGES: PanoramicGalleryImage[] = [
  {
    src: "https://cdn.21st.dev/assets/mirror/67/678d13ab2f51cc194ee7109f41e5c4b74a33f143dde876368a93b748a5bdb2f6.jpg",
    alt: "Modern House",
    caption: "01 · Modular Form",
  },
  {
    src: "https://cdn.21st.dev/assets/mirror/48/48db070b82ddcf8b658c59af85c75da59a27c6e58a5f00516c5f04e2bb56bfcc.jpg",
    alt: "Minimal Interior",
    caption: "02 · Clean Boundaries",
  },
  {
    src: "https://cdn.21st.dev/assets/mirror/cb/cb94e95db92613e6820992054bd69aacd17bb6d19975d7074e3a0918a2e58ffa.jpg",
    alt: "Skyscraper",
    caption: "03 · Scale & Elevation",
  },
  {
    src: "https://cdn.21st.dev/assets/mirror/06/060153d64d161b61d090d7657e16d704f526a67441b6f934b1972409f6d73f66.jpg",
    alt: "Concrete Geometry",
    caption: "04 · Structural Precision",
  },
  {
    src: "https://cdn.21st.dev/assets/mirror/8d/8d8f66905460755fb1a6f33b5b970c8b9b701d99736b19be4676cc355e0d4c21.jpg",
    alt: "Architectural Light",
    caption: "05 · Signal & Clarity",
  },
  {
    src: "https://cdn.21st.dev/assets/mirror/20/20806562e5940c806a03b58e7ab5125d9a4a3f15b246c19eb9e95a3d72094943.jpg",
    alt: "Brutalist Facade",
    caption: "06 · Resilient Systems",
  },
  {
    src: "https://cdn.21st.dev/assets/mirror/f7/f771a62135a4b1f1c1d1e7bcbb50f4992b3be90a151c85d790a32e10e3671819.jpg",
    alt: "Modern Courtyard",
    caption: "07 · Spatial Order",
  },
];

const CARD_RING_ACCENTS = [
  "hover:border-[#80b3ad]",
  "hover:border-[#f48c68]",
  "hover:border-[#3c9bf2]",
  "hover:border-[#7a60f9]",
];

export interface PanoramicSpreadHeroProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  images?: PanoramicGalleryImage[];
  className?: string;
}

export function PanoramicSpreadHero({
  eyebrow = "Visual Architecture",
  title = "Curated Systems.",
  description = "Scroll down to unspool the panoramic gallery. Precision backend engineering, applied AI research, and editorial digital craft.",
  images = DEFAULT_PANORAMIC_IMAGES,
  className,
}: PanoramicSpreadHeroProps) {
  const [viewport, setViewport] = useState({ w: 1280, h: 800 });

  useEffect(() => {
    const updateSize = () => setViewport({ w: window.innerWidth, h: window.innerHeight });
    updateSize();
    window.addEventListener("resize", updateSize, { passive: true });
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  const isMobile = viewport.w < 768;

  // Mobile: instant, zero-lag horizontal snap gallery with clean autofit typography
  if (isMobile) {
    return (
      <section
        aria-label={title}
        className={cn(
          "relative w-full border-t border-hairline bg-canvas py-16 text-ink",
          className
        )}
      >
        <div className="mx-auto max-w-6xl px-5">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-work-teal">
            {eyebrow}
          </p>
          <h2 className="mt-2.5 font-display text-3xl font-bold leading-[1.08] tracking-tight text-ink">
            {title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">{description}</p>
        </div>

        <div className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-3 [scrollbar-width:none]">
          {images.map((img, index) => (
            <MobileGalleryCard key={`${img.alt}-${index}`} img={img} index={index} />
          ))}
        </div>
      </section>
    );
  }

  return (
    <DesktopPanoramicStage
      eyebrow={eyebrow}
      title={title}
      description={description}
      images={images}
      viewport={viewport}
      className={className}
    />
  );
}

function MobileGalleryCard({
  img,
  index,
}: {
  img: PanoramicGalleryImage;
  index: number;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <figure className="m-0 w-[210px] shrink-0 snap-center">
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-hairline bg-surface p-1.5 shadow-lg">
        <div className="relative h-full w-full overflow-hidden rounded-xl bg-surface-elevated">
          {!imgFailed ? (
            <img
              src={img.src}
              alt={img.alt}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover object-center"
            />
          ) : (
            <div className="flex h-full w-full flex-col justify-between bg-surface-elevated p-3.5 text-left">
              <span className="font-mono text-[10px] tracking-wider text-work-teal">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="font-display text-xs font-semibold leading-tight text-ink">
                {img.alt}
              </span>
            </div>
          )}
          {img.caption && !imgFailed && (
            <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/82 via-black/35 to-transparent px-3 pb-2.5 pt-6 font-mono text-[10px] tracking-wider text-white/95">
              {img.caption}
            </figcaption>
          )}
        </div>
      </div>
    </figure>
  );
}

function DesktopPanoramicStage({
  eyebrow,
  title,
  description,
  images,
  viewport,
  className,
}: {
  eyebrow: string;
  title: string;
  description: string;
  images: PanoramicGalleryImage[];
  viewport: { w: number; h: number };
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion() ?? false;

  // Bind directly to scrollYProgress (no spring lag or mid-scroll React state flips)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const textOpacity = useTransform(scrollYProgress, [0.3, 0.65], [0, 1]);
  const textY = useTransform(scrollYProgress, [0.3, 0.7], [28, 0]);
  const scrollHintOpacity = useTransform(scrollYProgress, [0, 0.14], [1, 0]);

  const isCompactHeight = viewport.h < 780;

  return (
    <section
      ref={containerRef}
      aria-label={title}
      className={cn(
        "relative h-[160svh] w-full border-t border-hairline bg-canvas text-ink selection:bg-primary selection:text-primary-foreground",
        className
      )}
    >
      {/* Sticky full-viewport stage with navbar clearance */}
      <div className="sticky top-0 flex h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-architectural-grid pt-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_62%_48%_at_50%_38%,rgba(128,179,173,0.08)_0%,rgba(60,155,242,0.035)_45%,var(--bg-primary)_85%)]"
        />

        {/* Panoramic card stage (pure 2D GPU transforms) */}
        <div className="relative flex h-full w-full items-center justify-center">
          {images.map((img, index) => (
            <PanoramicGalleryCard
              key={`${img.alt}-${index}`}
              img={img}
              index={index}
              total={images.length}
              progress={scrollYProgress}
              viewportWidth={viewport.w}
              isCompactHeight={isCompactHeight}
              shouldReduceMotion={shouldReduceMotion}
            />
          ))}
        </div>

        {/* Scroll prompt prior to expansion */}
        <motion.div
          style={{ opacity: shouldReduceMotion ? 0 : scrollHintOpacity }}
          className="pointer-events-none absolute bottom-7 left-1/2 z-30 flex -translate-x-1/2 flex-col items-center gap-2 text-center"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-work-teal">
            Scroll to Unspool
          </span>
          <span className="h-6 w-px bg-gradient-to-b from-work-teal to-transparent" aria-hidden="true" />
        </motion.div>

        {/* Rising Editorial Typography */}
        <motion.div
          className="pointer-events-none absolute bottom-8 z-40 flex max-w-2xl flex-col items-center px-6 text-center lg:bottom-12"
          style={{
            opacity: shouldReduceMotion ? 1 : textOpacity,
            y: shouldReduceMotion ? 0 : textY,
          }}
        >
          <span className="mb-2 font-mono text-xs uppercase tracking-[0.22em] text-work-teal">
            {eyebrow}
          </span>
          <h2 className="font-display text-3xl font-bold leading-[1.05] tracking-tight text-ink lg:text-5xl">
            {title}
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted lg:text-base">
            {description}
          </p>
        </motion.div>
      </div>
    </section>
  );
}

interface PanoramicGalleryCardProps {
  img: PanoramicGalleryImage;
  index: number;
  total: number;
  progress: MotionValue<number>;
  viewportWidth: number;
  isCompactHeight: boolean;
  shouldReduceMotion: boolean;
}

function PanoramicGalleryCard({
  img,
  index,
  total,
  progress,
  viewportWidth,
  isCompactHeight,
  shouldReduceMotion,
}: PanoramicGalleryCardProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const centerOffset = index - (total - 1) / 2;
  const absOffset = Math.abs(centerOffset);
  const normalizedPos = total > 1 ? centerOffset / ((total - 1) / 2) : 0;

  const initialX = centerOffset * 6;
  const initialY = absOffset * 3 - (isCompactHeight ? 24 : 12);
  const initialRotate = centerOffset * 2.2;
  const initialScale = 1 - absOffset * 0.025;

  const spreadSpan = Math.min(viewportWidth * 0.82, 1140);
  const targetX = (normalizedPos * spreadSpan) / 2;
  const archDrop = Math.pow(Math.abs(normalizedPos), 1.85) * (isCompactHeight ? 84 : 118);
  const targetY = (isCompactHeight ? -104 : -118) + archDrop;
  const targetRotate = normalizedPos * 20;
  const targetScale = (isCompactHeight ? 0.86 : 0.94) - Math.abs(normalizedPos) * 0.05;

  const staggerStart = absOffset * 0.025;
  const staggerEnd = Math.min(0.82, 0.52 + absOffset * 0.045);

  const x = useTransform(progress, [staggerStart, staggerEnd], [initialX, targetX]);
  const y = useTransform(progress, [staggerStart, staggerEnd], [initialY, targetY]);
  const rotate = useTransform(progress, [staggerStart, staggerEnd], [initialRotate, targetRotate]);
  const scale = useTransform(progress, [staggerStart, staggerEnd], [initialScale, targetScale]);

  const zIndex = total - Math.round(absOffset);
  const accentRing = CARD_RING_ACCENTS[index % CARD_RING_ACCENTS.length];

  return (
    <motion.figure
      className="group absolute m-0 origin-center will-change-transform"
      style={{
        x: shouldReduceMotion ? targetX : x,
        y: shouldReduceMotion ? targetY : y,
        rotate: shouldReduceMotion ? targetRotate : rotate,
        scale: shouldReduceMotion ? targetScale : scale,
        zIndex,
      }}
    >
      <div
        className={cn(
          "relative h-[208px] w-[154px] overflow-hidden rounded-2xl border border-hairline bg-surface p-1.5 shadow-xl transition-colors duration-200 lg:h-[238px] lg:w-[176px]",
          accentRing
        )}
      >
        <div className="relative h-full w-full overflow-hidden rounded-xl bg-surface-elevated">
          {!imgFailed ? (
            <img
              src={img.src}
              alt={img.alt}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full flex-col justify-between bg-surface-elevated p-3.5 text-left">
              <span className="font-mono text-[10px] tracking-wider text-work-teal">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="font-display text-xs font-semibold leading-tight text-ink">
                {img.alt}
              </span>
            </div>
          )}

          {img.caption && !imgFailed && (
            <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent px-2.5 pb-2 pt-6 font-mono text-[9px] tracking-wider text-white/95">
              {img.caption}
            </figcaption>
          )}
        </div>
      </div>
    </motion.figure>
  );
}

export default PanoramicSpreadHero;
