"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";

export interface Frame {
  id: number;
  video: string;
  defaultPos: { x: number; y: number; w: number; h: number };
  corner?: string;
  edgeHorizontal?: string;
  edgeVertical?: string;
  mediaSize?: number;
  borderThickness?: number;
  borderSize?: number;
  isHovered?: boolean;
  /** Optional showcase metadata for editorial integrations */
  title?: string;
  category?: string;
  description?: string;
  accent?: string;
  subject?: string;
}

interface FrameComponentProps {
  video: string;
  width: number | string;
  height: number | string;
  className?: string;
  corner?: string;
  edgeHorizontal?: string;
  edgeVertical?: string;
  mediaSize: number;
  borderThickness: number;
  borderSize: number;
  showFrame: boolean;
  isHovered: boolean;
  autoplayAll: boolean;
  isInViewport: boolean;
  shouldLoadMedia: boolean;
  accent?: string;
  indexLabel?: string;
  title?: string;
}

function FrameComponent({
  video,
  width,
  height,
  className = "",
  corner,
  edgeHorizontal,
  edgeVertical,
  mediaSize,
  borderThickness,
  borderSize,
  showFrame,
  isHovered,
  autoplayAll,
  isInViewport,
  shouldLoadMedia,
  accent = "#80b3ad",
  indexLabel,
  title,
}: FrameComponentProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoFailed, setVideoFailed] = useState(false);

  const shouldPlay = isInViewport && (autoplayAll || isHovered);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || videoFailed) return;

    if (shouldPlay) {
      const playPromise = el.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          // Ignore browser autoplay restrictions gracefully
        });
      }
    } else {
      el.pause();
    }
  }, [shouldPlay, videoFailed, shouldLoadMedia]);

  const hasCustomFrameAssets = Boolean(corner && edgeHorizontal && edgeVertical);
  const effectiveBorderSize = showFrame ? Math.min(borderSize, 88) : 100;
  const effectivePadding = showFrame ? Math.max(borderThickness, 4) : 0;

  return (
    <div
      className={`relative select-none ${className}`}
      style={{
        width,
        height,
        transition: "width 0.3s ease-in-out, height 0.3s ease-in-out",
      }}
    >
      <div className="relative h-full w-full overflow-hidden rounded-lg bg-[#111114]">
        {/* Media Viewport with Exact DynamicFrameLayout Inset & Scale Math */}
        <div
          className="absolute inset-0 flex items-center justify-center overflow-hidden"
          style={{
            zIndex: 1,
            transition: "all 0.3s ease-in-out",
            padding: `${effectivePadding}px`,
            width: `${effectiveBorderSize}%`,
            height: `${effectiveBorderSize}%`,
            left: `${(100 - effectiveBorderSize) / 2}%`,
            top: `${(100 - effectiveBorderSize) / 2}%`,
          }}
        >
          <div
            className="relative h-full w-full overflow-hidden rounded-[6px]"
            style={{
              transform: `scale(${isHovered ? mediaSize * 1.04 : mediaSize})`,
              transformOrigin: "center",
              transition: "transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            {/* Subtle Matte Fallback Backdrop underneath the video */}
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background: `radial-gradient(circle at 75% 24%, ${accent}38 0%, #141418 68%, #0b0b0e 100%)`,
              }}
            />

            {/* Real Video Element — always visible once near viewport, zero opacity-0 lock */}
            {shouldLoadMedia && !videoFailed && video ? (
              <video
                ref={videoRef}
                className="relative z-[1] h-full w-full object-cover"
                src={`${video}#t=0.05`}
                loop
                muted
                playsInline
                preload="auto"
                onError={() => setVideoFailed(true)}
              />
            ) : null}
          </div>
        </div>

        {/* Original Frame Borders & Corners when showFrame is enabled */}
        {showFrame && hasCustomFrameAssets && (
          <div className="pointer-events-none absolute inset-0" style={{ zIndex: 2 }}>
            <div
              className="absolute left-0 top-0 h-10 w-10 bg-contain bg-no-repeat sm:h-12 sm:w-12"
              style={{ backgroundImage: `url(${corner})` }}
            />
            <div
              className="absolute right-0 top-0 h-10 w-10 bg-contain bg-no-repeat sm:h-12 sm:w-12"
              style={{ backgroundImage: `url(${corner})`, transform: "scaleX(-1)" }}
            />
            <div
              className="absolute bottom-0 left-0 h-10 w-10 bg-contain bg-no-repeat sm:h-12 sm:w-12"
              style={{ backgroundImage: `url(${corner})`, transform: "scaleY(-1)" }}
            />
            <div
              className="absolute bottom-0 right-0 h-10 w-10 bg-contain bg-no-repeat sm:h-12 sm:w-12"
              style={{ backgroundImage: `url(${corner})`, transform: "scale(-1, -1)" }}
            />
            <div
              className="absolute left-10 right-10 top-0 h-10 sm:left-12 sm:right-12 sm:h-12"
              style={{
                backgroundImage: `url(${edgeHorizontal})`,
                backgroundSize: "auto 48px",
                backgroundRepeat: "repeat-x",
              }}
            />
            <div
              className="absolute bottom-0 left-10 right-10 h-10 sm:left-12 sm:right-12 sm:h-12"
              style={{
                backgroundImage: `url(${edgeHorizontal})`,
                backgroundSize: "auto 48px",
                backgroundRepeat: "repeat-x",
                transform: "rotate(180deg)",
              }}
            />
            <div
              className="absolute bottom-10 left-0 top-10 w-10 sm:bottom-12 sm:top-12 sm:w-12"
              style={{
                backgroundImage: `url(${edgeVertical})`,
                backgroundSize: "48px auto",
                backgroundRepeat: "repeat-y",
              }}
            />
            <div
              className="absolute bottom-10 right-0 top-10 w-10 sm:bottom-12 sm:top-12 sm:w-12"
              style={{
                backgroundImage: `url(${edgeVertical})`,
                backgroundSize: "48px auto",
                backgroundRepeat: "repeat-y",
                transform: "scaleX(-1)",
              }}
            />
          </div>
        )}

        {/* Crisp Architectural Corner Frame Brackets when showFrame is enabled without PNGs */}
        {showFrame && !hasCustomFrameAssets && (
          <div className="pointer-events-none absolute inset-0" style={{ zIndex: 2 }}>
            <div
              className="absolute inset-[5px] rounded-[7px] border transition-colors duration-200"
              style={{ borderColor: isHovered ? accent : "rgba(255,255,255,0.18)" }}
            />
            <span
              className="absolute left-2 top-2 h-3.5 w-3.5 border-l-2 border-t-2"
              style={{ borderColor: accent }}
            />
            <span
              className="absolute right-2 top-2 h-3.5 w-3.5 border-r-2 border-t-2"
              style={{ borderColor: accent }}
            />
            <span
              className="absolute bottom-2 left-2 h-3.5 w-3.5 border-b-2 border-l-2"
              style={{ borderColor: accent }}
            />
            <span
              className="absolute bottom-2 right-2 h-3.5 w-3.5 border-b-2 border-r-2"
              style={{ borderColor: accent }}
            />
          </div>
        )}

        {/* Quiet Edge Highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[3] rounded-lg border transition-colors duration-200"
          style={{
            borderColor: isHovered ? accent : "rgba(255,255,255,0.1)",
          }}
        />

        {/* Minimal Hover Caption (Keeps Video Unobstructed at Rest) */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[4] bg-gradient-to-t from-black/80 via-black/35 to-transparent px-2.5 pb-2 pt-6 transition-opacity duration-200 sm:px-3 sm:pb-2.5"
          style={{ opacity: isHovered ? 1 : 0 }}
        >
          <div className="flex items-baseline justify-between gap-2">
            {title ? (
              <p className="truncate font-display text-[11px] font-semibold text-white sm:text-xs">
                {title}
              </p>
            ) : null}
            {indexLabel ? (
              <span
                className="shrink-0 font-mono text-[10px] font-semibold tabular-nums"
                style={{ color: accent }}
              >
                {indexLabel}
              </span>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}

export interface DynamicFrameLayoutProps {
  frames: Frame[];
  className?: string;
  showFrames?: boolean;
  autoplayMode?: "all" | "hover";
  hoverSize?: number;
  gapSize?: number;
  onActiveFrameChange?: (frame: Frame | null) => void;
  onFrameClick?: (frame: Frame) => void;
}

export function DynamicFrameLayout({
  frames: initialFrames,
  className = "",
  showFrames = false,
  autoplayMode = "hover",
  hoverSize = 6,
  gapSize = 4,
  onActiveFrameChange,
  onFrameClick,
}: DynamicFrameLayoutProps) {
  const [frames] = useState<Frame[]>(initialFrames);
  const [hovered, setHovered] = useState<{ row: number; col: number } | null>(null);
  const [shouldLoadMedia, setShouldLoadMedia] = useState(false);
  const [isInViewport, setIsInViewport] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Pre-load frames shortly before entering view, and pause playback whenever scrolled out of view
  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      setShouldLoadMedia(true);
      setIsInViewport(true);
      return;
    }

    const preloadObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoadMedia(true);
          preloadObserver.disconnect();
        }
      },
      { rootMargin: "800px 0px" },
    );

    const viewObserver = new IntersectionObserver(
      (entries) => {
        setIsInViewport(entries.some((entry) => entry.isIntersecting));
      },
      { threshold: 0.08 },
    );

    preloadObserver.observe(node);
    viewObserver.observe(node);

    return () => {
      preloadObserver.disconnect();
      viewObserver.disconnect();
    };
  }, []);

  const getRowSizes = () => {
    if (hovered === null) {
      return "4fr 4fr 4fr";
    }
    const { row } = hovered;
    const nonHoveredSize = (12 - hoverSize) / 2;
    return [0, 1, 2].map((r) => (r === row ? `${hoverSize}fr` : `${nonHoveredSize}fr`)).join(" ");
  };

  const getColSizes = () => {
    if (hovered === null) {
      return "4fr 4fr 4fr";
    }
    const { col } = hovered;
    const nonHoveredSize = (12 - hoverSize) / 2;
    return [0, 1, 2].map((c) => (c === col ? `${hoverSize}fr` : `${nonHoveredSize}fr`)).join(" ");
  };

  const getTransformOrigin = (x: number, y: number) => {
    const vertical = y === 0 ? "top" : y === 4 ? "center" : "bottom";
    const horizontal = x === 0 ? "left" : x === 4 ? "center" : "right";
    return `${vertical} ${horizontal}`;
  };

  const handleActivate = (row: number, col: number, frame: Frame) => {
    setHovered({ row, col });
    onActiveFrameChange?.(frame);
  };

  const handleDeactivate = () => {
    setHovered(null);
    onActiveFrameChange?.(null);
  };

  return (
    <div
      ref={containerRef}
      className={`relative h-full w-full ${className}`}
      style={{
        display: "grid",
        gridTemplateRows: getRowSizes(),
        gridTemplateColumns: getColSizes(),
        gap: `${gapSize}px`,
        transition: "grid-template-rows 0.4s ease, grid-template-columns 0.4s ease",
      }}
      onMouseLeave={handleDeactivate}
    >
      {frames.map((frame) => {
        const row = Math.floor(frame.defaultPos.y / 4);
        const col = Math.floor(frame.defaultPos.x / 4);
        const transformOrigin = getTransformOrigin(frame.defaultPos.x, frame.defaultPos.y);
        const isFrameHovered = hovered?.row === row && hovered?.col === col;

        return (
          <motion.div
            key={frame.id}
            role={onFrameClick ? "button" : undefined}
            tabIndex={onFrameClick ? 0 : undefined}
            aria-label={frame.title ? `Explore ${frame.title}` : `Preview frame ${frame.id}`}
            className={`relative min-h-0 min-w-0 ${onFrameClick ? "cursor-pointer" : ""}`}
            style={{
              transformOrigin,
              transition: "transform 0.4s ease",
            }}
            onMouseEnter={() => handleActivate(row, col, frame)}
            onFocus={() => handleActivate(row, col, frame)}
            onClick={() => {
              if (!isFrameHovered && window.matchMedia("(hover: none)").matches) {
                handleActivate(row, col, frame);
                return;
              }
              onFrameClick?.(frame);
            }}
            onKeyDown={(e) => {
              if (onFrameClick && (e.key === "Enter" || e.key === " ")) {
                e.preventDefault();
                onFrameClick(frame);
              }
            }}
          >
            <FrameComponent
              video={frame.video}
              width="100%"
              height="100%"
              className="h-full w-full"
              corner={frame.corner}
              edgeHorizontal={frame.edgeHorizontal}
              edgeVertical={frame.edgeVertical}
              mediaSize={frame.mediaSize ?? 1}
              borderThickness={frame.borderThickness ?? 4}
              borderSize={frame.borderSize ?? 86}
              showFrame={showFrames}
              isHovered={isFrameHovered}
              autoplayAll={autoplayMode === "all"}
              isInViewport={isInViewport}
              shouldLoadMedia={shouldLoadMedia}
              accent={frame.accent}
              indexLabel={`0${frame.id}`}
              title={frame.title}
            />
          </motion.div>
        );
      })}
    </div>
  );
}

export default DynamicFrameLayout;
