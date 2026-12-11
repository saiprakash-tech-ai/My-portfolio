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
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion() ?? false;
  const [viewport, setViewport] = useState({ w: 1280, h: 800 });

  useEffect(() => {
    const updateSize = () => setViewport({ w: window.innerWidth, h: window.innerHeight });
    updateSize();
    window.addEventListener("resize", updateSize, { passive: true });
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  // Identical sticky scroll-unspooling panoramic arch animation across Windows, tablets, and mobile
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const textOpacity = useTransform(scrollYProgress, [0.28, 0.64], [0, 1]);
  const textY = useTransform(scrollYProgress, [0.28, 0.68], [26, 0]);
  const scrollHintOpacity = useTransform(scrollYProgress, [0, 0.14], [1, 0]);

  const isMobile = viewport.w < 640;
  const isTablet = viewport.w >= 640 && viewport.w < 1024;
  const isCompactHeight = viewport.h < 760;

  return (
    <section
      ref={containerRef}
      aria-label={title}
      className={cn(
        "relative h-[155svh] w-full border-t border-hairline bg-canvas text-ink selection:bg-primary selection:text-primary-foreground sm:h-[160svh]",
        className
      )}
    >
      {/* Sticky full-viewport stage with navbar clearance */}
      <div className="sticky top-0 flex h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-architectural-grid pt-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_62%_48%_at_50%_38%,rgba(128,179,173,0.08)_0%,rgba(60,155,242,0.035)_45%,var(--bg-primary)_85%)]"
        />

        {/* Panoramic fanned card stage (pure 2D GPU transforms, responsive to phone & Windows) */}
        <div className="relative flex h-full w-full items-center justify-center">
          {images.map((img, index) => (
            <PanoramicGalleryCard
              key={`${img.alt}-${index}`}
              img={img}
              index={index}
              total={images.length}
              progress={scrollYProgress}
              viewportWidth={viewport.w}
              isMobile={isMobile}
              isTablet={isTablet}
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
          <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-work-teal sm:text-[11px]">
            Scroll to Unspool
          </span>
          <span
            className="h-5 w-px bg-gradient-to-b from-work-teal to-transparent sm:h-6"
            aria-hidden="true"
          />
        </motion.div>

        {/* Rising Editorial Typography */}
        <motion.div
          className="pointer-events-none absolute bottom-8 z-40 flex max-w-2xl flex-col items-center px-5 text-center sm:bottom-10 sm:px-6 lg:bottom-12"
          style={{
            opacity: shouldReduceMotion ? 1 : textOpacity,
            y: shouldReduceMotion ? 0 : textY,
          }}
        >
          <span className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-work-teal sm:mb-2 sm:text-xs">
            {eyebrow}
          </span>
          <h2 className="font-display text-2xl font-bold leading-[1.06] tracking-tight text-ink sm:text-4xl lg:text-5xl">
            {title}
          </h2>
          <p className="mt-2.5 max-w-md text-xs leading-relaxed text-muted sm:mt-3 sm:max-w-xl sm:text-sm lg:text-base">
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
  isMobile: boolean;
  isTablet: boolean;
  isCompactHeight: boolean;
  shouldReduceMotion: boolean;
}

function PanoramicGalleryCard({
  img,
  index,
  total,
  progress,
  viewportWidth,
  isMobile,
  isTablet,
  isCompactHeight,
  shouldReduceMotion,
}: PanoramicGalleryCardProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const centerOffset = index - (total - 1) / 2;
  const absOffset = Math.abs(centerOffset);
  const normalizedPos = total > 1 ? centerOffset / ((total - 1) / 2) : 0;

  const initialX = centerOffset * (isMobile ? 4 : 6);
  const initialY = absOffset * (isMobile ? 2.5 : 3) - (isMobile ? 32 : isCompactHeight ? 24 : 12);
  const initialRotate = centerOffset * (isMobile ? 2 : 2.2);
  const initialScale = 1 - absOffset * 0.025;

  // Scale spread neatly so outer cards stay cleanly framed on 320px-430px phones as well as Windows
  const spreadSpan = isMobile
    ? Math.max(220, Math.min(viewportWidth * 0.72, 310))
    : isTablet
      ? Math.min(viewportWidth * 0.76, 680)
      : Math.min(viewportWidth * 0.82, 1140);

  const targetX = (normalizedPos * spreadSpan) / 2;
  const archDrop =
    Math.pow(Math.abs(normalizedPos), 1.85) *
    (isMobile ? 48 : isTablet ? 76 : isCompactHeight ? 84 : 118);
  const targetY = (isMobile ? -98 : isCompactHeight ? -104 : -118) + archDrop;
  const targetRotate = normalizedPos * (isMobile ? 16 : 20);
  const targetScale =
    (isMobile ? 0.92 : isCompactHeight ? 0.86 : 0.94) - Math.abs(normalizedPos) * 0.05;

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
          "relative h-[138px] w-[102px] overflow-hidden rounded-xl border border-hairline bg-surface p-1 shadow-xl transition-colors duration-200 sm:h-[192px] sm:w-[142px] sm:rounded-2xl sm:p-1.5 lg:h-[238px] lg:w-[176px]",
          accentRing
        )}
      >
        <div className="relative h-full w-full overflow-hidden rounded-lg bg-surface-elevated sm:rounded-xl">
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
            <div className="flex h-full w-full flex-col justify-between bg-surface-elevated p-2.5 text-left sm:p-3.5">
              <span className="font-mono text-[9px] tracking-wider text-work-teal sm:text-[10px]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="font-display text-[10px] font-semibold leading-tight text-ink sm:text-xs">
                {img.alt}
              </span>
            </div>
          )}

          {img.caption && !imgFailed && (
            <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/82 via-black/35 to-transparent px-2 pb-1.5 pt-5 font-mono text-[8px] tracking-wider text-white/95 sm:px-2.5 sm:pb-2 sm:pt-6 sm:text-[9px]">
              {img.caption}
            </figcaption>
          )}
        </div>
      </div>
    </motion.figure>
  );
}

export default PanoramicSpreadHero;
