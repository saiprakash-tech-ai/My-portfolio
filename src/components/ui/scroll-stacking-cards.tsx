"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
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
    summary: "Retrieval-augmented clinical Q&A architecture grounded strictly in indexed medical guidelines.",
    url: "#projects",
    display: "Applied AI · RAG",
    image: makeFallbackArtwork("Clinical Guidelines RAG", "Dense Retrieval · Citation-Constrained Synthesis", "#80b3ad"),
    accent: "#80b3ad",
    tag: "01 · Artificial Intelligence",
  },
  {
    name: "Encrypted Traffic ML",
    summary: "Non-intrusive machine learning classification of encrypted network flows via statistical metadata.",
    url: "#projects",
    display: "Machine Learning · Python",
    image: makeFallbackArtwork("Encrypted Traffic ML", "Flow Metadata · Statistical Feature Engineering", "#f48c68"),
    accent: "#f48c68",
    tag: "02 · Machine Learning",
  },
  {
    name: "Brain Tumor Hybrid CNN-ViT",
    summary: "Ongoing M.Tech research evaluating adversarial robustness of Hybrid CNN-Transformer MRI models.",
    url: "#experience",
    display: "M.Tech Research · Deep Learning",
    image: makeFallbackArtwork("Hybrid CNN-Transformer", "MRI Classification · Multi-Attack Robustness", "#3c9bf2"),
    accent: "#3c9bf2",
    tag: "03 · Postgraduate Research",
  },
  {
    name: "Custom Freelance Builds",
    summary: "Tailored backend APIs, interactive web interfaces, and AI automation prototypes.",
    url: "#contact",
    display: "Custom Freelancing · Open",
    image: makeFallbackArtwork("Custom Software Builds", "Java & FastAPI Backends · React & AI Workflows", "#7a60f9"),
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
  const [isDesktop, setIsDesktop] = useState(true);
  const darkGround = isDarkHexColor(ground);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Mobile: instant, crisp stacked cards with zero scroll trapping or notch text overlap
  if (!isDesktop) {
    return (
      <section className={cn("relative w-full px-5 py-8", className)} aria-label="Interactive project deck">
        <div className="mx-auto flex max-w-2xl flex-col gap-5">
          {projects.map((p, i) => (
            <MobileDeckCard
              key={`${p.name}-${i}`}
              p={p}
              i={i}
              count={projects.length}
              ground={ground}
              darkGround={darkGround}
              onSelectProject={onSelectProject}
            />
          ))}
        </div>
        {children}
      </section>
    );
  }

  return (
    <DesktopProjectDeck
      projects={projects}
      ground={ground}
      darkGround={darkGround}
      onSelectProject={onSelectProject}
      className={className}
    >
      {children}
    </DesktopProjectDeck>
  );
}

function MobileDeckCard({
  p,
  i,
  count,
  ground,
  darkGround,
  onSelectProject,
}: {
  p: Project;
  i: number;
  count: number;
  ground: string;
  darkGround: boolean;
  onSelectProject?: (project: Project) => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const fallbackSrc = makeFallbackArtwork(p.name, p.summary, p.accent);

  const handleAction = () => {
    if (onSelectProject) {
      onSelectProject(p);
    } else if (p.url.startsWith("#")) {
      document.getElementById(p.url.slice(1))?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <article
      className={cn(
        "overflow-hidden rounded-2xl border shadow-lg",
        darkGround ? "border-white/14 bg-[#121216]" : "border-black/10 bg-white"
      )}
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        <img
          src={imgFailed ? fallbackSrc : p.image}
          alt={p.name}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/35"
        />
        <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-2 rounded-lg border border-white/20 bg-black/70 px-2.5 py-1 font-mono text-[10px] tracking-wider text-white/95">
          <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: p.accent }} />
          {p.tag ?? `${String(i + 1).padStart(2, "0")} / ${String(count).padStart(2, "0")}`}
        </span>
      </div>

      <div className="flex items-center justify-between gap-4 p-4" style={{ background: ground }}>
        <div className="min-w-0">
          <h3 className={cn("font-display text-base font-semibold", darkGround ? "text-[#FAFAFA]" : "text-[#09090B]")}>
            {p.name}
          </h3>
          <p className={cn("mt-1 line-clamp-2 text-xs leading-relaxed", darkGround ? "text-[#A1A1AA]" : "text-[#52525B]")}>
            {p.summary}
          </p>
        </div>
        <button
          type="button"
          onClick={handleAction}
          aria-label={`Explore ${p.name}`}
          className="grid size-10 shrink-0 place-items-center rounded-full text-white"
          style={{ background: p.accent }}
        >
          <ArrowUpRight className="size-4" strokeWidth={2.2} />
        </button>
      </div>
    </article>
  );
}

function DesktopProjectDeck({
  projects,
  ground,
  darkGround,
  onSelectProject,
  className,
  children,
}: {
  projects: Project[];
  ground: string;
  darkGround: boolean;
  onSelectProject?: (project: Project) => void;
  className?: string;
  children?: ReactNode;
}) {
  const deck = useRef<HTMLElement | null>(null);
  const reduce = useReducedMotion() ?? false;
  const count = projects.length;
  // Direct scroll binding for crisp 1:1 compositor responsiveness (zero spring lag)
  const { scrollYProgress } = useScroll({ target: deck, offset: ["start start", "end end"] });

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={deck}
        className={cn("relative w-full", className)}
        style={{ height: `${Math.max(1, count) * 52}svh` }}
        aria-label="Interactive project deck"
      >
        <div className="sticky top-0 grid h-[100svh] place-items-center overflow-hidden px-6 pt-14 [perspective:1600px] lg:px-12">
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

  const y = useTransform(progress, (v) => `${(1 - arrived(i, v, count)) * 102 - above(v) * 4}svh`);
  const scale = useTransform(progress, (v) => 0.93 + 0.07 * arrived(i, v, count) - above(v) * 0.04);
  const dim = useTransform(progress, (v) => above(v) * 0.22);
  const stillY = useTransform(progress, (v) => (arrived(i, v, count) >= 0.5 ? "0svh" : "105svh"));

  const fallbackSrc = makeFallbackArtwork(p.name, p.summary, p.accent);

  return (
    <motion.article
      aria-label={`${p.name}: ${p.summary}`}
      className="col-start-1 row-start-1 w-[min(100%,calc(64svh*16/9),1040px)] origin-[50%_25%] will-change-transform"
      style={{ zIndex: i + 1, ...(still ? { y: stillY } : { y, scale }) }}
    >
      <div
        className={cn(
          "relative overflow-hidden rounded-[22px] border shadow-[0_24px_56px_-20px_rgba(0,0,0,0.5)]",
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
          className="block aspect-[16/9] w-full object-cover object-center"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/82 via-black/22 to-black/30"
        />

        <div className="pointer-events-none absolute left-6 top-6 right-6 z-10 flex items-center justify-between gap-4">
          <span className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-black/72 px-3 py-1 font-mono text-[11px] tracking-wider text-white/95">
            <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: p.accent }} />
            {p.tag ?? `${String(i + 1).padStart(2, "0")} / ${String(count).padStart(2, "0")}`}
          </span>
          <span className="font-mono text-[11px] tabular-nums text-white/80">
            {String(i + 1).padStart(2, "0")} — {String(count).padStart(2, "0")}
          </span>
        </div>

        <div className="pointer-events-none absolute bottom-7 left-7 right-[320px] z-10">
          <p className="max-w-lg line-clamp-2 text-sm leading-relaxed text-white/90">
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
  const R = 18;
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
      <span className="flex flex-col text-left leading-tight">
        <span className={cn("font-display text-[16px] font-semibold tracking-[-0.015em] lg:text-[18px]", titleColor)}>
          {p.name}
        </span>
        <span
          className={cn(
            "font-mono text-[11px] underline-offset-4 group-hover:underline group-focus-visible:underline",
            subtitleColor
          )}
        >
          {p.display ?? host(p.url)}
        </span>
      </span>
      <span
        className="grid size-11 shrink-0 place-items-center rounded-full text-white transition-transform duration-200 ease-out group-hover:rotate-45 group-active:scale-90"
        style={{ background: p.accent }}
      >
        <ArrowUpRight className="size-5" strokeWidth={2.2} />
      </span>
    </>
  );

  const sharedClass =
    "group flex cursor-pointer items-center gap-4 rounded-tl-[20px] py-3 pr-2 pl-5 outline-none";

  return (
    <div className="absolute right-0 bottom-0 z-20">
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
              document.getElementById(p.url.slice(1))?.scrollIntoView({ behavior: "smooth", block: "start" });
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
