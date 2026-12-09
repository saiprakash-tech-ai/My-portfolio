"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";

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
  /** Optional editorial caption & click metadata for showcase integrations */
  title?: string;
  category?: string;
  accent?: string;
  subject?: string;
}

interface FrameComponentProps {
  video: string;
  mediaSize: number;
  borderThickness: number;
  borderSize: number;
  showFrame: boolean;
  isHovered: boolean;
  title?: string;
  category?: string;
  accent?: string;
  indexLabel?: string;
}

function FrameComponent({
  video,
  mediaSize,
  borderThickness,
  borderSize,
  showFrame,
  isHovered,
  title,
  category,
  accent = "#80b3ad",
  indexLabel,
}: FrameComponentProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoFailed, setVideoFailed] = useState(false);

  // Lazy-load video ONLY when actively hovered/focused so 9 background decoders never stall page load
  useEffect(() => {
    const el = videoRef.current;
    if (!el || videoFailed) return;
    if (isHovered) {
      const playPromise = el.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          // Ignore autoplay restriction errors smoothly
        });
      }
    } else {
      el.pause();
    }
  }, [isHovered, videoFailed]);

  return (
    <div className="relative h-full w-full overflow-hidden rounded-xl border border-white/12 bg-[#121216]">
      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{
          zIndex: 1,
          padding: showFrame ? `${borderThickness}px` : "0",
          width: showFrame ? `${borderSize}%` : "100%",
          height: showFrame ? `${borderSize}%` : "100%",
          left: showFrame ? `${(100 - borderSize) / 2}%` : "0",
          top: showFrame ? `${(100 - borderSize) / 2}%` : "0",
        }}
      >
        {/* Lightweight instant architectural backdrop (always visible, 0ms decode) */}
        <div
          className="relative h-full w-full overflow-hidden"
          style={{
            background: `radial-gradient(circle at 82% 22%, ${accent}28, #111116 68%)`,
            transform: `scale(${isHovered ? mediaSize * 1.03 : mediaSize})`,
            transformOrigin: "center",
            transition: "transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        >
          {/* Subtle architectural blueprint grid overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-25"
            style={{
              backgroundImage: `linear-gradient(to right, ${accent}24 1px, transparent 1px), linear-gradient(to bottom, ${accent}24 1px, transparent 1px)`,
              backgroundSize: "36px 36px",
            }}
          />

          {/* Top-left frame index badge */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-3 font-mono text-[10px] tracking-widest opacity-80 sm:left-4 sm:top-3.5"
            style={{ color: accent }}
          >
            {indexLabel ?? "01"}
          </span>

          {/* Mount video element strictly on active hover so page load stays instantaneous */}
          {isHovered && !videoFailed && video ? (
            <video
              ref={videoRef}
              className="absolute inset-0 h-full w-full object-cover"
              src={video}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              onError={() => setVideoFailed(true)}
            />
          ) : null}
        </div>
      </div>

      {/* Contrast scrim & editorial metadata overlay */}
      {(title || category) && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-black/85 via-black/30 to-transparent transition-opacity duration-200"
            style={{ opacity: isHovered ? 0.94 : 0.8 }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-0 top-0 z-[3] h-[2px] transition-opacity duration-200"
            style={{
              backgroundColor: accent,
              opacity: isHovered ? 1 : 0.45,
            }}
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] flex items-end justify-between gap-2 p-3 sm:p-4">
            <div className="min-w-0">
              {category && (
                <p
                  className="truncate font-mono text-[10px] font-semibold tracking-wider uppercase"
                  style={{ color: accent }}
                >
                  {category}
                </p>
              )}
              {title && (
                <p className="mt-0.5 line-clamp-2 font-display text-xs font-semibold leading-snug text-white sm:truncate sm:text-sm">
                  {title}
                </p>
              )}
            </div>
            <span
              className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[#09090B] transition-transform duration-200"
              style={{
                backgroundColor: accent,
                transform: isHovered ? "scale(1)" : "scale(0.88)",
                opacity: isHovered ? 1 : 0.8,
              }}
            >
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </div>
        </>
      )}
    </div>
  );
}

export interface DynamicFrameLayoutProps {
  frames: Frame[];
  className?: string;
  showFrames?: boolean;
  hoverSize?: number;
  gapSize?: number;
  onFrameClick?: (frame: Frame) => void;
}

export function DynamicFrameLayout({
  frames: initialFrames,
  className = "",
  showFrames = false,
  hoverSize = 6,
  gapSize = 6,
  onFrameClick,
}: DynamicFrameLayoutProps) {
  const [frames] = useState<Frame[]>(initialFrames);
  const [hovered, setHovered] = useState<{ row: number; col: number } | null>(null);
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Mobile/small tablet: crisp responsive 2-column grid with guaranteed readability and zero layout thrashing
  if (!isDesktop) {
    return (
      <div className={`grid grid-cols-1 gap-3 sm:grid-cols-2 ${className}`}>
        {frames.map((frame) => (
          <button
            key={frame.id}
            type="button"
            onClick={() => onFrameClick?.(frame)}
            aria-label={frame.title ? `Inquire about ${frame.title}` : `Preview frame ${frame.id}`}
            className="relative aspect-[16/10] w-full text-left focus-visible:outline-2"
          >
            <FrameComponent
              video={frame.video}
              mediaSize={1}
              borderThickness={0}
              borderSize={100}
              showFrame={showFrames}
              isHovered={false}
              title={frame.title}
              category={frame.category}
              accent={frame.accent}
              indexLabel={`0${frame.id}`}
            />
          </button>
        ))}
      </div>
    );
  }

  const getRowSizes = () => {
    if (hovered === null) return "4fr 4fr 4fr";
    const { row } = hovered;
    const nonHoveredSize = (12 - hoverSize) / 2;
    return [0, 1, 2].map((r) => (r === row ? `${hoverSize}fr` : `${nonHoveredSize}fr`)).join(" ");
  };

  const getColSizes = () => {
    if (hovered === null) return "4fr 4fr 4fr";
    const { col } = hovered;
    const nonHoveredSize = (12 - hoverSize) / 2;
    return [0, 1, 2].map((c) => (c === col ? `${hoverSize}fr` : `${nonHoveredSize}fr`)).join(" ");
  };

  return (
    <div
      className={`relative h-full w-full ${className}`}
      style={{
        display: "grid",
        gridTemplateRows: getRowSizes(),
        gridTemplateColumns: getColSizes(),
        gap: `${gapSize}px`,
        transition:
          "grid-template-rows 0.32s cubic-bezier(0.16, 1, 0.3, 1), grid-template-columns 0.32s cubic-bezier(0.16, 1, 0.3, 1)",
      }}
    >
      {frames.map((frame) => {
        const row = Math.floor(frame.defaultPos.y / 4);
        const col = Math.floor(frame.defaultPos.x / 4);
        const active = hovered?.row === row && hovered?.col === col;

        return (
          <div
            key={frame.id}
            role={onFrameClick ? "button" : undefined}
            tabIndex={onFrameClick ? 0 : undefined}
            aria-label={frame.title ? `Inquire about ${frame.title}` : `Preview frame ${frame.id}`}
            className={`relative min-h-0 min-w-0 ${onFrameClick ? "cursor-pointer" : ""}`}
            onMouseEnter={() => setHovered({ row, col })}
            onMouseLeave={() => setHovered(null)}
            onFocus={() => setHovered({ row, col })}
            onBlur={() => setHovered(null)}
            onClick={() => onFrameClick?.(frame)}
            onKeyDown={(e) => {
              if (onFrameClick && (e.key === "Enter" || e.key === " ")) {
                e.preventDefault();
                onFrameClick(frame);
              }
            }}
          >
            <FrameComponent
              video={frame.video}
              mediaSize={frame.mediaSize ?? 1}
              borderThickness={frame.borderThickness ?? 0}
              borderSize={frame.borderSize ?? 100}
              showFrame={showFrames}
              isHovered={active}
              title={frame.title}
              category={frame.category}
              accent={frame.accent}
              indexLabel={`0${frame.id}`}
            />
          </div>
        );
      })}
    </div>
  );
}

export default DynamicFrameLayout;
