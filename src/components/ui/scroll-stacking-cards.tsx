"use client";

import { useRef, useState, type ReactNode } from "react";
import {
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type Project = {
  name: string;
  summary: string;
  url: string;
  display?: string;
  image: string;
  accent: string;
  tag?: string;
};

function makeFallbackArtwork(title: string, subtitle: string, accent: string): string {
  const safeTitle = title.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const safeSubtitle = subtitle.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#09090B"/>
        <stop offset="100%" stop-color="#18181B"/>
      </linearGradient>
    </defs>
    <rect width="1280" height="720" fill="url(#bg)"/>
    <circle cx="980" cy="220" r="240" fill="${accent}" fill-opacity="0.16"/>
    <rect x="88" y="96" width="1104" height="528" rx="24" fill="none" stroke="rgba(255,255,255,0.14)" stroke-width="1.5"/>
    <text x="136" y="296" fill="#FAFAFA" font-family="ui-sans-serif, system-ui, sans-serif" font-size="60" font-weight="700" letter-spacing="-1.5">${safeTitle}</text>
    <text x="136" y="362" fill="#A1A1AA" font-family="ui-sans-serif, system-ui, sans-serif" font-size="26">${safeSubtitle}</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export const DEFAULT_PROJECTS: Project[] = [
  {
    name: "Clinical Guidelines RAG",
    summary:
      "Retrieval-augmented clinical Q&A architecture grounded strictly in indexed medical guidelines.",
    url: "#projects",
    display: "Applied AI · RAG",
    image: makeFallbackArtwork(
      "Clinical Guidelines RAG",
      "Dense Retrieval · Citation-Constrained Synthesis",
      "#80b3ad"
    ),
    accent: "#80b3ad",
    tag: "01 · Artificial Intelligence",
  },
  {
    name: "Encrypted Traffic ML",
    summary:
      "Non-intrusive machine learning classification of encrypted network flows via statistical metadata.",
    url: "#projects",
    display: "Machine Learning · Python",
    image: makeFallbackArtwork(
      "Encrypted Traffic ML",
      "Flow Metadata · Statistical Feature Engineering",
      "#f48c68"
    ),
    accent: "#f48c68",
    tag: "02 · Machine Learning",
  },
  {
    name: "Brain Tumor Hybrid CNN-ViT",
    summary:
      "Ongoing M.Tech research evaluating adversarial robustness of Hybrid CNN-Transformer MRI models.",
    url: "#experience",
    display: "M.Tech Research · Deep Learning",
    image: makeFallbackArtwork(
      "Hybrid CNN-Transformer",
      "MRI Classification · Multi-Attack Robustness",
      "#3c9bf2"
    ),
    accent: "#3c9bf2",
    tag: "03 · Postgraduate Research",
  },
  {
    name: "Custom Freelance Builds",
    summary: "Tailored backend APIs, interactive web interfaces, and AI automation prototypes.",
    url: "#contact",
    display: "Custom Freelancing · Open",
    image: makeFallbackArtwork(
      "Custom Software Builds",
      "Java & FastAPI Backends · React & AI Workflows",
      "#7a60f9"
    ),
    accent: "#7a60f9",
    tag: "04 · Freelance Engineering",
  },
];

const host = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

function isDarkHexColor(hex: string): boolean {
  const clean = hex.trim().replace("#", "");
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) return false;
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 < 0.45;
}

export type ProjectDeckProps = {
  projects?: Project[];
  ground?: string;
  onSelectProject?: (project: Project) => void;
  className?: string;
  children?: ReactNode;
};

export function ProjectDeck({
  projects = DEFAULT_PROJECTS,
  ground = "#E7E8EA",
  onSelectProject,
  className,
  children,
}: ProjectDeckProps) {
  const deck = useRef<HTMLElement | null>(null);
  const reduce = useReducedMotion() ?? false;
  const count = projects.length;
  const darkGround = isDarkHexColor(ground);

  // Identical sticky scroll-stacking deck + sculpted cutout notch on mobile, tablet, and Windows
  const { scrollYProgress } = useScroll({ target: deck, offset: ["start start", "end end"] });

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={deck}
        className={cn("relative w-full", className)}
        style={{ height: `${Math.max(1, count) * 52}svh` }}
        aria-label="Interactive project deck"
      >
        <div className="sticky top-0 grid h-[100svh] place-items-center overflow-hidden px-4 pt-14 [perspective:1600px] sm:px-6 lg:px-12">
          {projects.map((p, i) => (
            <DeckCard
              key={`${p.name}-${i}`}
              p={p}
              i={i}
              count={count}
              progress={scrollYProgress}
              still={reduce}
              ground={ground}
              darkGround={darkGround}
              onSelectProject={onSelectProject}
            />
          ))}
        </div>
      </section>
      {children}
    </MotionConfig>
  );
}

const easeOut = (t: number) => 1 - (1 - t) ** 3;
const ENTER = 0.72;

function arrived(j: number, v: number, count: number) {
  if (j <= 0) return 1;
  const span = Math.max(1, count - 1);
  return easeOut(clamp01((v * span - (j - 1)) / ENTER));
}

function DeckCard({
  p,
  i,
  count,
  progress,
  still,
  ground,
  darkGround,
  onSelectProject,
}: {
  p: Project;
  i: number;
  count: number;
  progress: MotionValue<number>;
  still: boolean;
  ground: string;
  darkGround: boolean;
  onSelectProject?: (project: Project) => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  const above = (v: number) => {
    let n = 0;
    for (let j = i + 1; j < count; j++) n += arrived(j, v, count);
    return Math.min(3, n);
  };

  const y = useTransform(progress, (v) => `${(1 - arrived(i, v, count)) * 102 - above(v) * 3.5}svh`);
  const scale = useTransform(progress, (v) => 0.93 + 0.07 * arrived(i, v, count) - above(v) * 0.04);
  const dim = useTransform(progress, (v) => above(v) * 0.22);
  const stillY = useTransform(progress, (v) => (arrived(i, v, count) >= 0.5 ? "0svh" : "105svh"));

  const fallbackSrc = makeFallbackArtwork(p.name, p.summary, p.accent);

  return (
    <motion.article
      aria-label={`${p.name}: ${p.summary}`}
      className="col-start-1 row-start-1 w-full max-w-[min(100%,calc(64svh*16/9),1040px)] origin-[50%_25%] will-change-transform"
      style={{ zIndex: i + 1, ...(still ? { y: stillY } : { y, scale }) }}
    >
      <div
        className={cn(
          "relative overflow-hidden rounded-[20px] border shadow-[0_24px_56px_-20px_rgba(0,0,0,0.5)] sm:rounded-[22px]",
          darkGround ? "border-white/15" : "border-slate-900/12"
        )}
        style={{ background: ground }}
      >
        <img
          src={imgFailed ? fallbackSrc : p.image}
          alt={p.name}
          loading={i < 2 ? "eager" : "lazy"}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="block aspect-[4/5] max-h-[68svh] w-full object-cover object-center sm:aspect-[16/10] md:aspect-[16/9]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/88 via-black/30 to-black/38"
        />

        <div className="pointer-events-none absolute left-3.5 top-3.5 right-3.5 z-10 flex items-center justify-between gap-2 sm:left-6 sm:top-6 sm:right-6 sm:gap-4">
          <span className="inline-flex max-w-[75%] items-center gap-1.5 truncate rounded-lg border border-white/20 bg-black/72 px-2.5 py-1 font-mono text-[10px] tracking-wider text-white/95 sm:gap-2 sm:px-3 sm:text-[11px]">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: p.accent }} />
            <span className="truncate">
              {p.tag ?? `${String(i + 1).padStart(2, "0")} / ${String(count).padStart(2, "0")}`}
            </span>
          </span>
          <span className="shrink-0 font-mono text-[10px] tabular-nums text-white/80 sm:text-[11px]">
            {String(i + 1).padStart(2, "0")} — {String(count).padStart(2, "0")}
          </span>
        </div>

        {/* Summary sits cleanly above the sculpted notch on mobile and beside it on desktop */}
        <div className="pointer-events-none absolute bottom-[78px] left-4 right-4 z-10 sm:bottom-7 sm:left-7 sm:right-[280px] lg:right-[320px]">
          <p className="max-w-lg line-clamp-3 text-xs leading-relaxed text-white/92 sm:line-clamp-2 sm:text-sm">
            {p.summary}
          </p>
        </div>

        <Visit p={p} ground={ground} darkGround={darkGround} onSelectProject={onSelectProject} />

        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#050508]"
          style={{ opacity: still ? 0 : dim }}
        />
      </div>
    </motion.article>
  );
}

function Visit({
  p,
  ground,
  darkGround,
  onSelectProject,
}: {
  p: Project;
  ground: string;
  darkGround: boolean;
  onSelectProject?: (project: Project) => void;
}) {
  const R = 16;
  const corner = (
    <svg aria-hidden="true" width={R} height={R} viewBox={`0 0 ${R} ${R}`} className="block">
      <path d={`M${R} 0 V${R} H0 A${R} ${R} 0 0 0 ${R} 0 Z`} fill={ground} />
    </svg>
  );

  const isExternal = /^https?:\/\//i.test(p.url);
  const titleColor = darkGround ? "text-[#FAFAFA]" : "text-[#09090B]";
  const subtitleColor = darkGround ? "text-[#A1A1AA]" : "text-[#52525B]";

  const content = (
    <>
      <span className="flex min-w-0 flex-col text-left leading-tight">
        <span
          className={cn(
            "truncate font-display text-[13px] font-semibold tracking-[-0.015em] sm:text-[16px] lg:text-[18px]",
            titleColor
          )}
        >
          {p.name}
        </span>
        <span
          className={cn(
            "truncate font-mono text-[10px] underline-offset-4 group-hover:underline group-focus-visible:underline sm:text-[11px]",
            subtitleColor
          )}
        >
          {p.display ?? host(p.url)}
        </span>
      </span>
      <span
        className="grid size-9 shrink-0 place-items-center rounded-full text-white transition-transform duration-200 ease-out group-hover:rotate-45 group-active:scale-90 sm:size-11"
        style={{ background: p.accent }}
      >
        <ArrowUpRight className="size-4 sm:size-5" strokeWidth={2.2} />
      </span>
    </>
  );

  const sharedClass =
    "group flex max-w-[calc(100%-16px)] cursor-pointer items-center gap-2.5 rounded-tl-[18px] py-2 pr-2 pl-3.5 outline-none sm:max-w-none sm:gap-4 sm:rounded-tl-[20px] sm:py-3 sm:pr-2 sm:pl-5";

  return (
    <div className="absolute right-0 bottom-0 z-20 flex max-w-[92%] justify-end">
      <div className="absolute right-0 bottom-full">{corner}</div>
      <div className="absolute right-full bottom-0">{corner}</div>
      {isExternal && !onSelectProject ? (
        <a
          href={p.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit ${p.name} at ${host(p.url)} (opens in a new tab)`}
          className={sharedClass}
          style={{ background: ground }}
        >
          {content}
        </a>
      ) : (
        <button
          type="button"
          onClick={() => {
            if (onSelectProject) {
              onSelectProject(p);
            } else if (p.url.startsWith("#")) {
              document.getElementById(p.url.slice(1))?.scrollIntoView({
                behavior: "smooth",
                block: "start",
              });
            }
          }}
          aria-label={`Explore ${p.name}`}
          className={sharedClass}
          style={{ background: ground }}
        >
          {content}
        </button>
      )}
    </div>
  );
}

export default ProjectDeck;
