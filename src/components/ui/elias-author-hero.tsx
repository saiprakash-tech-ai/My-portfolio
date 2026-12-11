'use client'

/**
 * Elias: an editorial author hero. A giant outlined name, a cut-out portrait, a hardcover book carousel, a letter
 * to tomorrow that writes itself, an ink splash intro and an ink-spotlight cursor.
 *
 * Content lives in props (see EliasProps).
 * Dependencies: motion (motion/react), lucide-react
 */

import {
  createContext,
  Fragment,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore
} from 'react'
import type { PointerEvent as ReactPointerEvent, SVGProps } from 'react'
import {
  animate,
  AnimatePresence,
  domAnimation,
  LazyMotion,
  m,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform
} from 'motion/react'
import type { MotionStyle, Transition } from 'motion/react'
import { ArrowRightIcon, ArrowUpRightIcon } from 'lucide-react'

// Joins the truthy class names; the block's classes are passed through untouched
const cn = (...classes: Array<string | false | null | undefined>) => classes.filter(Boolean).join(' ')

/* ------------------------------ Props ------------------------------ */

export interface EliasNavItem {
  /** Visible label of the link */
  label: string
  /** Link target */
  href: string
  /** Marks the current page (renders aria-current="page" and the accent colour) */
  active?: boolean
}

export interface EliasBook {
  /** Small label under the book, e.g. "The Latest Book" */
  label: string
  /** Book title, printed on the spine and used for the accessible name */
  title: string
  /** The cover title, broken by hand into lines */
  coverLines: string[]
  /** Topics listed next to the label */
  topics: string[]
  /** Which built-in pastel cover illustration to draw */
  art: 'sunrise' | 'lamp' | 'path' | 'days'
  /** Cover paper, cover type and spine colours (any CSS colour) */
  colors: { cover: string; type: string; spine: string }
  /** Eyebrow of the first page, e.g. "Chapter one" */
  chapter: string
  /** Title of the first chapter */
  chapterTitle: string
  /** Opening text shown on the first page when the book is open */
  text: string
}

export interface EliasLetter {
  /** Small heading on the sheet and accessible name of the letter */
  eyebrow: string
  /** Greeting line, e.g. "Dear tomorrow," */
  greeting: string
  /** Label of the stamp that presses when a letter is finished */
  stamp: string
  /** Word printed in the postmark, above the date */
  postmark: string
  /** The monogram pressed into the wax seal */
  seal: string
  /** Caption shown with the sealed envelope */
  sealing: string
  /** The promises typed out one after another */
  messages: string[]
  /** Word before the letter counter, e.g. "Letter" (renders "Letter 01 / 04") */
  counter: string
}

export interface EliasSocialLink {
  /** Visible label */
  label: string
  /** Link target, opens in a new tab */
  href: string
}

export interface EliasMotion {
  /** When each part starts revealing, in seconds after the splash opens */
  delays: {
    nav: number
    first: number
    last: number
    portrait: number
    book: number
    pad: number
    intro: number
    socials: number
  }
  /** Gap between one letter of the name rising and the next, in seconds */
  letterStagger: number
  /** How far each layer drifts as the cursor crosses the hero, in px */
  depth: { portrait: number; first: number; last: number }
  /** The self-writing letter, in seconds */
  letter: {
    perCharacter: number
    pauseAfterPunctuation: number
    beforeSeal: number
    press: number
    sealHold: number
  }
  /** How far the book turns toward the cursor, in degrees */
  bookTilt: number
  /** How far the cover swings open on hover, in degrees */
  bookOpen: number
  /** How long each book rests before the next slides in, in seconds */
  bookCycle: number
  /** The ink spotlight: radius in px and the delay before it opens, in seconds */
  spotlight: { radius: number; readyAfter: number }
  /** The custom cursor sizes in px and the label shown over the book */
  cursor: { dot: number; ring: number; disc: number; readLabel: string }
}

export interface EliasSplash {
  /** When the outlines start tracing, in seconds */
  drawAt: number
  /** How long an outline takes to trace, in seconds */
  drawDuration: number
  /** When the light sweeps in to fill the letters, in seconds */
  floodAt: number
  /** How long the sweep takes, in seconds */
  floodDuration: number
  /** When the ink page opens onto the hero, in seconds */
  openAt: number
  /** How long the opening takes, in seconds */
  openDuration: number
  /** The longest the splash waits for the display font, in seconds */
  fontTimeout: number
}

type Overrides<T> = { [K in keyof T]?: T[K] extends object ? Partial<T[K]> : T[K] }

export interface EliasProps {
  /** Wordmark in the navbar and where it links. Default: empty */
  brand?: { name: string; href: string }
  /** Navbar links: the first group sits left of the wordmark, the second to its right. Default: none */
  navLinks?: { left: EliasNavItem[]; right: EliasNavItem[] }
  /** The navbar's call-to-action button. Default: not shown */
  navCta?: { label: string; href: string }
  /** The status note at the navbar's left edge (label and detail). Default: empty */
  navStatus?: { label: string; detail: string }
  /** The two giant name lines: the first in the accent colour, the second in ink. Default: empty */
  name?: { first: string; last: string }
  /** Roles, the hand-broken headline lines and the description under them. Default: empty */
  intro?: { roles: string[]; headline: string[]; description: string }
  /** The cut-out portrait (transparent, cropped at the waist); omit to render without one */
  portrait?: { src: string; alt: string; width: number; height: number }
  /** Books shown one at a time in the book card; omit to hide the card. Default: none */
  books?: EliasBook[]
  /** Link and labels shared by the book card. Default: empty */
  bookCard?: { href: string; open: string; close: string; folio: string }
  /** The self-writing letter to tomorrow; omit to hide it */
  letter?: EliasLetter
  /** Social links at the bottom. Default: none */
  socialLinks?: EliasSocialLink[]
  /** Overrides for the motion dials (delays, depth, timings). Default: the original design values */
  motion?: Overrides<EliasMotion>
  /** Overrides for the opening splash timings. Default: the original design values */
  splash?: Partial<EliasSplash>
  /** Forces reduced motion on or off; by default the visitor's prefers-reduced-motion setting is used */
  reducedMotion?: boolean
  /** Whether to show the full-screen ink splash overlay on mount. Default: false (safe for embedded sections) */
  showSplash?: boolean
  /** Whether to show the built-in top navbar. Default: true */
  showNavbar?: boolean
  /** Whether to replace the system cursor with the custom InkCursor inside the section. Default: true */
  showCustomCursor?: boolean
  /** Whether to enable the SVG feMorphology ink-outline spotlight mask on pointer hover. Default: false (smoother 60fps) */
  enableInkSpotlight?: boolean
  /** Heading tag for the giant display name. Use 'h2' when embedded below a page hero <h1>. Default: 'h1' */
  headingTag?: 'h1' | 'h2'
  /** Color theme preset. Default: 'editorial' */
  theme?: 'editorial' | 'dark' | 'light'
  /** Optional click handler for the book card external/section arrow link */
  onBookLinkClick?: (book: EliasBook) => void
  /** Optional click handler for bottom shortcut/social links */
  onSocialLinkClick?: (link: EliasSocialLink) => void
  /** External gate (e.g. page preloader exit) before masked hero reveal runs. Default: true */
  ready?: boolean
  /** Extra classes for the outer wrapper */
  className?: string
}

/* ----------------------------- Defaults ----------------------------- */

const EASE = [0.16, 1, 0.3, 1] as const

const DEFAULT_MOTION: EliasMotion = {
  delays: { nav: 0, first: 0.1, last: 0.25, portrait: 0.4, book: 0.6, pad: 0.7, intro: 0.8, socials: 1.15 },
  letterStagger: 0.055,
  depth: { portrait: 14, first: 6, last: 9 },
  letter: { perCharacter: 0.075, pauseAfterPunctuation: 0.36, beforeSeal: 1.4, press: 0.8, sealHold: 4.8 },
  bookTilt: 14,
  bookOpen: 34,
  bookCycle: 3,
  spotlight: { radius: 145, readyAfter: 1.2 },
  cursor: { dot: 10, ring: 44, disc: 72, readLabel: 'Click' }
}

const DEFAULT_SPLASH: EliasSplash = {
  drawAt: 0.1,
  drawDuration: 0.75,
  floodAt: 0.7,
  floodDuration: 0.65,
  openAt: 1.4,
  openDuration: 0.85,
  fontTimeout: 1.2
}

const MEDIA = {
  finePointer: '(hover: hover) and (pointer: fine)',
  composition: '(min-width: 1024px) and (min-aspect-ratio: 5/4)',
  reducedMotion: '(prefers-reduced-motion: reduce)'
}

interface EliasContextValue {
  BRAND: { name: string; href: string }
  NAV_LINKS: { left: EliasNavItem[]; right: EliasNavItem[] }
  NAV_CTA: { label: string; href: string } | undefined
  NAV_STATUS: { label: string; detail: string }
  NAME: { first: string; last: string }
  INTRO: { roles: string[]; headline: string[]; description: string }
  IMAGES: { portrait: { src: string; alt: string; width: number; height: number } | undefined }
  BOOKS: EliasBook[]
  BOOK_CARD: { href: string; open: string; close: string; folio: string }
  LETTER: EliasLetter
  SOCIAL_LINKS: EliasSocialLink[]
  MOTION: EliasMotion
  SPLASH: EliasSplash
  REDUCED: boolean | undefined
  SHOW_SPLASH: boolean
  SHOW_NAVBAR: boolean
  SHOW_CUSTOM_CURSOR: boolean
  ENABLE_INK_SPOTLIGHT: boolean
  HEADING_TAG: 'h1' | 'h2'
  READY: boolean
  ON_BOOK_LINK_CLICK?: (book: EliasBook) => void
  ON_SOCIAL_LINK_CLICK?: (link: EliasSocialLink) => void
}

const EMPTY_LETTER: EliasLetter = {
  eyebrow: '',
  greeting: '',
  stamp: '',
  postmark: '',
  seal: '',
  sealing: '',
  messages: [],
  counter: ''
}

const EliasContext = createContext<EliasContextValue | null>(null)

const useElias = () => {
  const value = useContext(EliasContext)
  if (!value) throw new Error('Elias parts must render inside <Elias>')
  return value
}

const useReduce = () => {
  const { REDUCED } = useElias()
  const system = useReducedMotion()
  return REDUCED ?? system
}

/* ----------------------------- Parts ----------------------------- */

const IntroContext = createContext(true)
const useIntroStarted = () => useContext(IntroContext)

const OnScreenContext = createContext(true)
const useHeroOnScreen = () => useContext(OnScreenContext)

const useMediaQuery = (query: string) => {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const list = window.matchMedia(query)
      list.addEventListener('change', onChange)
      return () => list.removeEventListener('change', onChange)
    },
    [query]
  )

  return useSyncExternalStore(
    subscribe,
    () => (typeof window !== 'undefined' ? window.matchMedia(query).matches : false),
    () => false
  )
}

const reveal = (reduceMotion: boolean | null, delay: number, duration = 1): Transition => {
  return reduceMotion ? { duration: 0 } : { delay, duration, ease: EASE }
}

const AuthorInkFilters = (props: SVGProps<SVGSVGElement>) => {
  return (
    <svg width='0' height='0' aria-hidden focusable='false' className='absolute' {...props}>
      <filter id='ea-ink-duotone' colorInterpolationFilters='sRGB'>
        <feColorMatrix
          type='matrix'
          values='0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0 0 0 1 0'
        />
        <feComponentTransfer>
          <feFuncR type='table' tableValues='0.090 0.25 1 0.965' />
          <feFuncG type='table' tableValues='0.078 0.215 0.282 0.957' />
          <feFuncB type='table' tableValues='0.071 0.195 0.161 0.941' />
        </feComponentTransfer>
      </filter>

      <filter id='ea-ink-outline'>
        <feMorphology in='SourceAlpha' operator='erode' radius='2' result='inside' />
        <feComposite in='SourceGraphic' in2='inside' operator='out' />
      </filter>
    </svg>
  )
}

const AuthorCoverDays = (props: SVGProps<SVGSVGElement>) => {
  const days = Array.from({ length: 20 }, (_, index) => ({
    x: 20 + (index % 5) * 15,
    y: 84 + Math.floor(index / 5) * 11,
    marked: index === 12
  }))

  return (
    <svg viewBox='0 0 100 139' preserveAspectRatio='xMidYMid slice' aria-hidden {...props}>
      <rect width='100' height='139' fill='#3c9bf2' />
      {days.map(day => (
        <circle
          key={`${day.x}-${day.y}`}
          cx={day.x}
          cy={day.y}
          r={day.marked ? 5 : 3.4}
          fill='#09090b'
          fillOpacity={day.marked ? 0.92 : 0.22}
        />
      ))}
    </svg>
  )
}

const AuthorCoverLamp = (props: SVGProps<SVGSVGElement>) => {
  return (
    <svg viewBox='0 0 100 139' preserveAspectRatio='xMidYMid slice' aria-hidden {...props}>
      <rect width='100' height='139' fill='#7a60f9' />
      <circle cx='70' cy='86' r='30' fill='#ffffff' fillOpacity='0.14' />
      <circle cx='70' cy='86' r='14' fill='#ffffff' fillOpacity='0.28' />
      <rect x='12' y='112' width='56' height='10' rx='1.5' fill='#ffffff' fillOpacity='0.55' />
      <rect x='18' y='102' width='46' height='10' rx='1.5' fill='#ffffff' fillOpacity='0.38' />
      <rect x='14' y='92' width='40' height='10' rx='1.5' fill='#80b3ad' fillOpacity='0.75' />
      <rect x='0' y='122' width='100' height='17' fill='#09090b' fillOpacity='0.22' />
    </svg>
  )
}

const AuthorCoverPath = (props: SVGProps<SVGSVGElement>) => {
  return (
    <svg viewBox='0 0 100 139' preserveAspectRatio='xMidYMid slice' aria-hidden {...props}>
      <rect width='100' height='139' fill='#f48c68' />
      <circle cx='84' cy='30' r='7' fill='#09090b' fillOpacity='0.82' />
      <path
        d='M92 139c-10-14-34-14-30-28s24-12 14-26-46-6-50-18'
        fill='none'
        stroke='#09090b'
        strokeOpacity='0.28'
        strokeWidth='7'
        strokeLinecap='round'
      />
      <g fill='#09090b' fillOpacity='0.72'>
        <circle cx='79' cy='128' r='1.6' />
        <circle cx='65' cy='116' r='1.6' />
        <circle cx='73' cy='100' r='1.6' />
        <circle cx='60' cy='88' r='1.6' />
        <circle cx='42' cy='82' r='1.6' />
      </g>
    </svg>
  )
}

const AuthorCoverSunrise = (props: SVGProps<SVGSVGElement>) => {
  return (
    <svg viewBox='0 0 100 139' preserveAspectRatio='xMidYMid slice' aria-hidden {...props}>
      <rect width='100' height='139' fill='#80b3ad' />
      <circle cx='50' cy='96' r='38' fill='#ffffff' fillOpacity='0.22' />
      <path d='M20 96a30 30 0 0 1 60 0Z' fill='#09090b' fillOpacity='0.75' />
      <rect y='96' width='100' height='43' fill='#09090b' fillOpacity='0.14' />
      <rect x='14' y='104' width='72' height='2.4' rx='1.2' fill='#09090b' fillOpacity='0.5' />
      <rect x='24' y='112' width='52' height='2.4' rx='1.2' fill='#09090b' fillOpacity='0.38' />
      <rect x='34' y='120' width='32' height='2.4' rx='1.2' fill='#09090b' fillOpacity='0.26' />
    </svg>
  )
}

type InkButtonProps = {
  label: string
  icon?: 'right' | 'up-right'
  href?: string
  disabled?: boolean
  onClick?: () => void
  className?: string
}

const InkButton = ({ label, icon = 'right', href, disabled = false, onClick, className }: InkButtonProps) => {
  const Arrow = icon === 'up-right' ? ArrowUpRightIcon : ArrowRightIcon
  const classes = cn('ea-cta', icon === 'up-right' && 'ea-cta-diagonal', className)

  const content = (
    <>
      <span className='ea-cta-label'>{label}</span>
      <span aria-hidden className='ea-cta-mark'>
        <Arrow className='ea-cta-arrow ea-cta-arrow-out' strokeWidth={2} />
        <Arrow className='ea-cta-arrow ea-cta-arrow-in' strokeWidth={2} />
      </span>
    </>
  )

  if (href) {
    return (
      <a href={href} className={classes}>
        {content}
      </a>
    )
  }

  return (
    <button type='button' className={classes} disabled={disabled} onClick={onClick}>
      {content}
    </button>
  )
}

type MaskedWordProps = {
  text: string
  delay: number
  from: 'below' | 'above'
  reverse?: boolean
}

const measureKerning = (element: HTMLElement, text: string) => {
  const context = document.createElement('canvas').getContext('2d')
  if (!context) return []

  const style = getComputedStyle(element)
  const shown = style.textTransform === 'uppercase' ? text.toUpperCase() : text
  context.font = `${style.fontWeight} 100px ${style.fontFamily}`

  const width = (value: string) => context.measureText(value).width

  return [...shown].map((letter, index) => {
    const next = shown[index + 1]
    return next ? (width(letter + next) - width(letter) - width(next)) / 100 : 0
  })
}

const MaskedWord = ({ text, delay, from, reverse = false }: MaskedWordProps) => {
  const { MOTION } = useElias()
  const [kerning, setKerning] = useState<number[]>([])
  const wordRef = useRef<HTMLSpanElement>(null)
  const reduceMotion = useReduce()
  const started = useIntroStarted()

  const letters = [...text]
  const offset = from === 'below' ? '105%' : '-105%'

  useEffect(() => {
    let active = true
    document.fonts.ready.then(() => {
      if (active && wordRef.current) setKerning(measureKerning(wordRef.current, text))
    })
    return () => {
      active = false
    }
  }, [text])

  return (
    <span ref={wordRef} aria-hidden className='inline-block whitespace-nowrap'>
      {letters.map((letter, index) => {
        const order = reverse ? letters.length - 1 - index : index
        return (
          <span
            key={`${letter}-${index}`}
            className='ea-letter-mask inline-block'
            style={kerning[index] ? { marginRight: `${kerning[index]}em` } : undefined}
          >
            <m.span
              className='inline-block'
              initial={{ transform: `translateY(${offset})` }}
              animate={started ? { transform: 'translateY(0%)' } : undefined}
              transition={reveal(reduceMotion, delay + order * MOTION.letterStagger, 1.05)}
            >
              {letter}
            </m.span>
          </span>
        )
      })}
    </span>
  )
}

type CursorMode = 'dot' | 'link' | 'read'

const TRAIL_SPRING = { stiffness: 420, damping: 34, mass: 0.5 }

const modeFor = (target: EventTarget | null): CursorMode => {
  if (!(target instanceof Element)) return 'dot'
  if (target.closest('.ea-book-frame')) return 'read'
  if (target.closest('a, button')) return 'link'
  return 'dot'
}

const InkCursor = () => {
  const [mode, setMode] = useState<CursorMode>('dot')
  const rootRef = useRef<HTMLDivElement>(null)
  const modeRef = useRef<CursorMode>('dot')

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const visible = useMotionValue(0)
  const trailX = useSpring(x, TRAIL_SPRING)
  const trailY = useSpring(y, TRAIL_SPRING)

  const { MOTION } = useElias()
  const { dot, ring, disc, readLabel } = MOTION.cursor

  useEffect(() => {
    const hero = rootRef.current?.parentElement
    if (!hero) return

    const handleMove = (event: PointerEvent) => {
      const rect = hero.getBoundingClientRect()
      const next = modeFor(event.target)
      x.set(event.clientX - rect.left)
      y.set(event.clientY - rect.top)
      visible.set(1)

      if (next !== modeRef.current) {
        modeRef.current = next
        setMode(next)
      }
    }

    const handleLeave = () => visible.set(0)

    hero.addEventListener('pointermove', handleMove, { passive: true })
    hero.addEventListener('pointerleave', handleLeave)

    return () => {
      hero.removeEventListener('pointermove', handleMove)
      hero.removeEventListener('pointerleave', handleLeave)
    }
  }, [x, y, visible])

  return (
    <div ref={rootRef} aria-hidden className='pointer-events-none absolute inset-0 z-[60] overflow-hidden'>
      <m.div className='absolute top-0 left-0' style={{ x: trailX, y: trailY, opacity: visible }}>
        <m.div
          className='border-ea-accent absolute rounded-full border-[1.5px]'
          style={{ width: ring, height: ring, left: -ring / 2, top: -ring / 2 }}
          initial={{ transform: 'scale(0.2)', opacity: 0 }}
          animate={mode === 'link' ? { transform: 'scale(1)', opacity: 1 } : { transform: 'scale(0.2)', opacity: 0 }}
          transition={{ duration: 0.35, ease: EASE }}
        />
        <m.div
          className='bg-ea-accent text-ea-page absolute grid place-items-center rounded-full text-[11px] font-medium tracking-[0.18em] uppercase'
          style={{ width: disc, height: disc, left: -disc / 2, top: -disc / 2 }}
          initial={{ transform: 'scale(0)', opacity: 0 }}
          animate={mode === 'read' ? { transform: 'scale(1)', opacity: 1 } : { transform: 'scale(0)', opacity: 0 }}
          transition={{ duration: 0.4, ease: EASE }}
        >
          {readLabel}
        </m.div>
      </m.div>

      <m.div className='absolute top-0 left-0' style={{ x, y, opacity: visible }}>
        <m.div
          className='bg-ea-accent ring-ea-page absolute rounded-full ring-2'
          style={{ width: dot, height: dot, left: -dot / 2, top: -dot / 2 }}
          animate={{ transform: mode === 'dot' ? 'scale(1)' : mode === 'link' ? 'scale(0.5)' : 'scale(0)' }}
          transition={{ duration: 0.3, ease: EASE }}
        />
      </m.div>
    </div>
  )
}

const SWEEP_EASE = [0.76, 0, 0.24, 1] as const
const FLOOD = { fromRadius: 70, toRadius: 760 }

type InkSplashProps = { onOpen: () => void }

const InkSplash = ({ onOpen }: InkSplashProps) => {
  const { INTRO, NAME, SPLASH } = useElias()
  const [tracing, setTracing] = useState(false)
  const [done, setDone] = useState(false)
  const openedRef = useRef(false)

  const clipId = useId()
  const wipeId = useId()
  const hole = useMotionValue(0)
  const holeEdge = useTransform(hole, value => value - 1)
  const maskImage = useMotionTemplate`radial-gradient(circle ${hole}px at 50% 50%, transparent ${holeEdge}px, #000 ${hole}px)`

  const open = useCallback(() => {
    if (openedRef.current) return
    openedRef.current = true
    onOpen()

    const radius = Math.hypot(window.innerWidth, window.innerHeight) / 2 + 24
    animate(hole, radius, { duration: SPLASH.openDuration, ease: SWEEP_EASE }).then(() => setDone(true))
  }, [hole, onOpen, SPLASH.openDuration])

  useEffect(() => {
    let active = true
    const timeout = new Promise(resolve => window.setTimeout(resolve, SPLASH.fontTimeout * 1000))
    Promise.race([document.fonts.ready, timeout]).then(() => {
      if (active) setTracing(true)
    })
    return () => {
      active = false
    }
  }, [SPLASH.fontTimeout])

  useEffect(() => {
    if (!tracing) return
    const timer = window.setTimeout(open, SPLASH.openAt * 1000)
    return () => window.clearTimeout(timer)
  }, [tracing, open, SPLASH.openAt])

  useEffect(() => {
    if (done) return
    const root = document.documentElement
    const previous = root.style.overflow
    root.style.overflow = 'hidden'
    window.addEventListener('keydown', open)
    return () => {
      root.style.overflow = previous
      window.removeEventListener('keydown', open)
    }
  }, [done, open])

  if (done) return null

  return (
    <m.div
      aria-hidden
      className='ea-splash bg-ea-ink fixed top-0 left-0 z-50 flex h-svh w-full flex-col'
      style={{ maskImage, WebkitMaskImage: maskImage }}
      onPointerDown={open}
    >
      <div className='ea-wrap flex h-19 shrink-0 items-center'>
        <m.p
          className='text-ea-page/70 flex gap-[0.6em] text-[11px] font-medium tracking-[0.2em] uppercase'
          initial={{ opacity: 0 }}
          animate={tracing ? { opacity: 1 } : undefined}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          {INTRO.roles.map((role, index) => (
            <Fragment key={role}>
              {index > 0 && <span className='text-ea-accent'>/</span>}
              <span>{role}</span>
            </Fragment>
          ))}
        </m.p>
      </div>

      <div className='pointer-events-none absolute inset-0 flex items-center justify-center'>
        <svg viewBox='0 23 1000 414' className='ea-splash-name font-ea-display font-black'>
          <defs>
            <clipPath id={wipeId}>
              <m.rect
                x={0}
                y={0}
                width={1000}
                height={440}
                style={{ originX: 0 }}
                initial={{ scaleX: 0 }}
                animate={tracing ? { scaleX: 1 } : undefined}
                transition={{ delay: SPLASH.drawAt, duration: SPLASH.drawDuration, ease: EASE }}
              />
            </clipPath>
            <clipPath id={clipId}>
              <m.circle
                cx={0}
                cy={230}
                r={FLOOD.fromRadius}
                initial={{ x: -260, scale: 1 }}
                animate={tracing ? { x: 500, scale: FLOOD.toRadius / FLOOD.fromRadius } : undefined}
                transition={{ delay: SPLASH.floodAt, duration: SPLASH.floodDuration, ease: SWEEP_EASE }}
              />
            </clipPath>
          </defs>

          <g clipPath={`url(#${wipeId})`} filter='url(#ea-ink-outline)' textAnchor='middle'>
            <text x={500} y={255} fontSize={300} letterSpacing='0.02em' fill='var(--color-ea-accent)'>
              {NAME.first.toUpperCase()}
            </text>
            <text x={500} y={424} fontSize={196} letterSpacing='0.02em' fill='var(--color-ea-page)'>
              {NAME.last.toUpperCase()}
            </text>
          </g>

          <g clipPath={`url(#${clipId})`} textAnchor='middle'>
            <text x={500} y={255} fontSize={300} letterSpacing='0.02em' fill='var(--color-ea-accent)'>
              {NAME.first.toUpperCase()}
            </text>
            <text x={500} y={424} fontSize={196} letterSpacing='0.02em' fill='var(--color-ea-page)'>
              {NAME.last.toUpperCase()}
            </text>
          </g>
        </svg>
      </div>
    </m.div>
  )
}

type NavLinkProps = { label: string; href: string; active?: boolean; step: number }

const NavLink = ({ label, href, active = false, step }: NavLinkProps) => {
  const { MOTION } = useElias()
  const reduceMotion = useReduce()
  const started = useIntroStarted()

  return (
    <m.li
      initial={{ opacity: 0, transform: 'translateY(8px)' }}
      animate={started ? { opacity: 1, transform: 'translateY(0px)' } : undefined}
      transition={reveal(reduceMotion, MOTION.delays.nav + 0.15 + step * 0.08, 0.8)}
    >
      <a
        href={href}
        aria-current={active ? 'page' : undefined}
        className={cn(
          'ea-nav-link inline-flex min-h-10 items-center gap-2 font-medium uppercase',
          active ? 'text-ea-accent' : 'text-ea-ink'
        )}
      >
        <span className='ea-roll'>
          <span>{label}</span>
          <span aria-hidden>{label}</span>
        </span>
      </a>
    </m.li>
  )
}

const HeroNavbar = () => {
  const { BRAND, MOTION, NAV_CTA, NAV_LINKS, NAV_STATUS } = useElias()
  const reduceMotion = useReduce()
  const started = useIntroStarted()
  const { left, right } = NAV_LINKS

  return (
    <header className='ea-wrap'>
      <nav aria-label='Editorial navigation' className='ea-nav'>
        <a
          href={BRAND.href}
          className='ea-nav-logo font-ea-display text-ea-accent overflow-y-clip leading-none font-black tracking-[-0.045em] uppercase'
        >
          <m.span
            className='block'
            initial={{ transform: 'translateY(105%)' }}
            animate={started ? { transform: 'translateY(0%)' } : undefined}
            transition={reveal(reduceMotion, MOTION.delays.nav, 0.9)}
          >
            {BRAND.name}
          </m.span>
        </a>

        {NAV_STATUS.label && (
          <m.p
            className='ea-nav-status'
            initial={{ opacity: 0 }}
            animate={started ? { opacity: 1 } : undefined}
            transition={reveal(reduceMotion, MOTION.delays.nav + 0.5, 0.8)}
          >
            <span aria-hidden className='ea-nav-status-dot' />
            {NAV_STATUS.label}
            <span aria-hidden className='text-ea-accent'>
              ·
            </span>
            <span className='text-ea-ink'>{NAV_STATUS.detail}</span>
          </m.p>
        )}

        <ul className='ea-nav-left'>
          {left.map((link, index) => (
            <NavLink key={link.label} {...link} step={left.length - 1 - index} />
          ))}
        </ul>

        <ul className='ea-nav-right'>
          {right.map((link, index) => (
            <NavLink key={link.label} {...link} step={index} />
          ))}
        </ul>

        <m.div
          className='ea-nav-cta'
          initial={{ opacity: 0, transform: 'translateY(8px)' }}
          animate={started ? { opacity: 1, transform: 'translateY(0px)' } : undefined}
          transition={reveal(reduceMotion, MOTION.delays.nav + 0.15 + right.length * 0.08, 0.8)}
        >
          {NAV_CTA && <InkButton label={NAV_CTA.label} href={NAV_CTA.href} icon='up-right' />}
        </m.div>
      </nav>
    </header>
  )
}

const WRITTEN = {
  hidden: { opacity: 0, transform: 'translateY(0.45em)', clipPath: 'inset(0% 0% 100% 0%)' },
  shown: { opacity: 1, transform: 'translateY(0em)', clipPath: 'inset(-20% -5% -35% -5%)' }
}

const AuthorIntro = () => {
  const { INTRO, MOTION } = useElias()
  const reduceMotion = useReduce()
  const started = useIntroStarted()
  const start = MOTION.delays.intro

  return (
    <div className='ea-intro'>
      <m.p
        className='ea-intro-roles text-ea-ink font-medium uppercase'
        initial={WRITTEN.hidden}
        animate={started ? WRITTEN.shown : undefined}
        transition={reveal(reduceMotion, start, 0.9)}
      >
        {INTRO.roles.map((role, index) => (
          <Fragment key={role}>
            {index > 0 && (
              <span aria-hidden className='text-ea-accent'>
                /
              </span>
            )}
            <span>{role}</span>
          </Fragment>
        ))}
      </m.p>

      <p className='ea-intro-headline text-ea-ink font-medium'>
        {INTRO.headline.map((line, index) => (
          <m.span
            key={line}
            className='block'
            initial={WRITTEN.hidden}
            animate={started ? WRITTEN.shown : undefined}
            transition={reveal(reduceMotion, start + 0.1 + index * 0.09, 1)}
          >
            {line}
          </m.span>
        ))}
      </p>

      <m.hr
        className='ea-intro-rule bg-ea-accent origin-left border-0'
        initial={{ transform: 'scaleX(0)' }}
        animate={started ? { transform: 'scaleX(1)' } : undefined}
        transition={reveal(reduceMotion, start + 0.45, 0.9)}
      />

      <m.p
        className='ea-intro-description text-ea-muted font-light'
        initial={{ opacity: 0, transform: 'translateY(10px)' }}
        animate={started ? { opacity: 1, transform: 'translateY(0px)' } : undefined}
        transition={reveal(reduceMotion, start + 0.55, 0.9)}
      >
        {INTRO.description}
      </m.p>
    </div>
  )
}

const SocialLinks = () => {
  const { MOTION, SOCIAL_LINKS, ON_SOCIAL_LINK_CLICK } = useElias()
  const reduceMotion = useReduce()
  const started = useIntroStarted()
  const enter = (step: number) => reveal(reduceMotion, MOTION.delays.socials + step * 0.07, 0.8)

  if (SOCIAL_LINKS.length === 0) return null

  return (
    <ul
      aria-label='Section links'
      className='ea-socials text-ea-ink flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[12.5px] sm:gap-x-2.5 sm:text-[14px] lg:gap-x-2 lg:text-[13px]'
    >
      {SOCIAL_LINKS.map((link, index) => {
        const isHash = link.href.startsWith('#')
        return (
          <Fragment key={link.label}>
            {index > 0 && (
              <m.li
                aria-hidden
                className='text-ea-accent'
                initial={{ opacity: 0 }}
                animate={started ? { opacity: 1 } : undefined}
                transition={enter(index * 2 - 1)}
              >
                /
              </m.li>
            )}
            <m.li
              initial={{ opacity: 0, transform: 'translateY(8px)' }}
              animate={started ? { opacity: 1, transform: 'translateY(0px)' } : undefined}
              transition={enter(index * 2)}
            >
              <a
                href={link.href}
                target={isHash ? undefined : '_blank'}
                rel={isHash ? undefined : 'noreferrer'}
                onClick={e => {
                  if (ON_SOCIAL_LINK_CLICK) {
                    e.preventDefault()
                    ON_SOCIAL_LINK_CLICK(link)
                    return
                  }
                  if (isHash && link.href.length > 1) {
                    const target = document.getElementById(link.href.slice(1))
                    if (target) {
                      e.preventDefault()
                      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
                    }
                  }
                }}
                className='ea-link inline-flex min-h-8 sm:min-h-10 items-center whitespace-nowrap'
              >
                {link.label}
              </a>
            </m.li>
          </Fragment>
        )
      })}
    </ul>
  )
}

type Stage = 'typing' | 'pressing' | 'sealing'

const tomorrowLabel = () => {
  const date = new Date()
  date.setDate(date.getDate() + 1)
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

const pad = (value: number) => String(value).padStart(2, '0')

type EnvelopeProps = { date: string }

const Envelope = ({ date }: EnvelopeProps) => {
  const { LETTER } = useElias()
  const reduceMotion = useReduce()
  const timing = (delay: number, duration: number) =>
    reduceMotion ? { duration: 0 } : { delay, duration, ease: EASE }

  return (
    <span aria-hidden className='ea-envelope'>
      <m.span
        className='ea-envelope-letter'
        initial={{ transform: 'translateY(-78%)' }}
        animate={{ transform: 'translateY(6%)' }}
        transition={timing(0.2, 1.05)}
      />
      <span className='ea-envelope-side ea-envelope-left' />
      <span className='ea-envelope-side ea-envelope-right' />
      <span className='ea-envelope-bottom' />
      <m.span
        className='ea-envelope-flap'
        initial={{ transform: 'rotateX(180deg)', opacity: 0 }}
        animate={{ transform: 'rotateX(0deg)', opacity: 1 }}
        transition={timing(1.2, 0.95)}
      >
        <span className='ea-envelope-flap-shape' />
      </m.span>
      <m.span
        className='ea-wax-seal font-ea-display'
        initial={{ transform: 'scale(2.2)', opacity: 0 }}
        animate={{ transform: 'scale(1)', opacity: 1 }}
        transition={timing(2.25, 0.55)}
      >
        {LETTER.seal}
      </m.span>
      <m.span
        className='ea-postmark'
        initial={{ transform: 'scale(1.7) rotate(-34deg)', opacity: 0 }}
        animate={{ transform: 'scale(1) rotate(-12deg)', opacity: 1 }}
        transition={timing(2.75, 0.55)}
      >
        <span>{LETTER.postmark}</span>
        <span className='ea-postmark-date'>{date}</span>
      </m.span>
    </span>
  )
}

const TomorrowLetter = () => {
  const { LETTER, MOTION } = useElias()
  const [index, setIndex] = useState(0)
  const [typed, setTyped] = useState(0)
  const [stage, setStage] = useState<Stage>('typing')
  const waitedRef = useRef({ step: '', ms: 0 })

  const reduceMotion = useReduce()
  const started = useIntroStarted()
  const onScreen = useHeroOnScreen()

  const timing = MOTION.letter
  const message = LETTER.messages[index] ?? ''
  const shown = reduceMotion ? message : message.slice(0, typed)
  const finished = shown.length === message.length
  const swap = reduceMotion ? { duration: 0 } : { duration: 0.75, ease: EASE }

  useEffect(() => {
    if (!started || reduceMotion || !onScreen || !message) return

    let delay: number
    let step: () => void

    if (stage === 'typing' && typed < message.length) {
      const previous = message[typed - 1] ?? ''
      delay = timing.perCharacter + (/[,.]/.test(previous) ? timing.pauseAfterPunctuation : 0)
      step = () => setTyped(count => count + 1)
    } else if (stage === 'typing') {
      delay = timing.beforeSeal
      step = () => setStage('pressing')
    } else if (stage === 'pressing') {
      delay = timing.press
      step = () => setStage('sealing')
    } else {
      delay = timing.sealHold
      step = () => {
        setIndex(current => (current + 1) % LETTER.messages.length)
        setTyped(0)
        setStage('typing')
      }
    }

    const key = `${index}:${stage}:${typed}`
    const waited = waitedRef.current.step === key ? waitedRef.current.ms : 0
    const begun = performance.now() - waited
    const timer = window.setTimeout(step, Math.max(0, delay * 1000 - waited))

    return () => {
      waitedRef.current = { step: key, ms: performance.now() - begun }
      window.clearTimeout(timer)
    }
  }, [started, reduceMotion, onScreen, index, stage, typed, message, timing, LETTER.messages.length])

  return (
    <m.section
      aria-label={LETTER.eyebrow}
      className='ea-pad'
      initial={{ clipPath: 'inset(0% 0% 0% 100%)' }}
      animate={started ? { clipPath: 'inset(-12% -12% -16% -12%)' } : undefined}
      transition={reveal(reduceMotion, MOTION.delays.pad, 1.15)}
    >
      <p className='sr-only'>{`${LETTER.greeting} ${LETTER.messages[0] ?? ''}`}</p>

      <div aria-hidden className='ea-pad-inner'>
        <AnimatePresence mode='wait' initial={false}>
          {stage !== 'sealing' ? (
            <m.div
              key={`sheet-${index}`}
              className='ea-letter-sheet'
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 28, scale: 0.96 }}
              transition={swap}
            >
              <p className='ea-letter-eyebrow'>{LETTER.eyebrow}</p>
              <span className={cn('ea-letter-stamp', finished && 'is-ready', stage === 'pressing' && 'is-pressed')}>
                {LETTER.stamp}
              </span>
              <p className='ea-letter-greeting'>{LETTER.greeting}</p>
              <p className='ea-letter-field ea-letter-read'>
                {shown}
                {stage === 'typing' && !reduceMotion && <span className='ea-letter-caret' />}
              </p>
              <p className='ea-letter-meta'>
                {LETTER.counter} {pad(index + 1)} / {pad(LETTER.messages.length)}
              </p>
            </m.div>
          ) : (
            <m.div
              key={`envelope-${index}`}
              className='ea-letter-envelope-view'
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, x: '70%', rotate: 8 }}
              transition={reduceMotion ? { duration: 0 } : { duration: 0.9, ease: [0.6, 0, 0.35, 1] }}
            >
              <p className='ea-letter-eyebrow'>
                {LETTER.sealing} · {tomorrowLabel()}
              </p>
              <Envelope date={tomorrowLabel()} />
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </m.section>
  )
}

const COVER_ART = {
  sunrise: AuthorCoverSunrise,
  lamp: AuthorCoverLamp,
  path: AuthorCoverPath,
  days: AuthorCoverDays
}

const TURN_SPRING = { stiffness: 160, damping: 20, mass: 0.7 }
const OPEN_SPRING = { stiffness: 90, damping: 17, mass: 0.9 }
const REST = { rotateY: -24, rotateX: 6 }

const FeaturedBook = () => {
  const { BOOK_CARD, BOOKS, MOTION, NAME, ON_BOOK_LINK_CLICK } = useElias()
  const [index, setIndex] = useState(0)
  const [open, setOpen] = useState(false)
  const [cycled, setCycled] = useState(false)
  const [hovered, setHovered] = useState(false)

  const swapRef = useRef<number | null>(null)
  const shownRef = useRef<{ index: number; ms: number } | null>(null)

  const reduceMotion = useReduce()
  const started = useIntroStarted()
  const onScreen = useHeroOnScreen()
  const finePointer = useMediaQuery(MEDIA.finePointer)

  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const peek = useMotionValue(0)
  const openness = useMotionValue(0)

  const springX = useSpring(pointerX, TURN_SPRING)
  const springY = useSpring(pointerY, TURN_SPRING)
  const springPeek = useSpring(peek, TURN_SPRING)
  const springOpen = useSpring(openness, OPEN_SPRING)

  const rotateY = useTransform(
    [springX, springOpen],
    ([x, o]: number[]) => (REST.rotateY + x * MOTION.bookTilt) * (1 - o) + x * 3 * o
  )

  const rotateX = useTransform(
    [springY, springOpen],
    ([y, o]: number[]) => (REST.rotateX - y * MOTION.bookTilt * 0.5) * (1 - o) - y * 2 * o
  )

  const shiftX = useTransform(springOpen, value => `${value * 50}%`)
  const scale = useTransform(springOpen, value => 1 + value * 0.2)
  const shadowScale = useTransform(springOpen, value => 1 + value * 1.1)

  const coverRotate = useTransform(
    [springPeek, springOpen],
    ([p, o]: number[]) => -Math.max(p * MOTION.bookOpen, o * 178)
  )

  const turnActive = finePointer && !reduceMotion
  const { delays } = MOTION
  const book = BOOKS[index]
  const CoverArt = COVER_ART[book.art as keyof typeof COVER_ART]

  const coverStyle = {
    rotateY,
    rotateX,
    x: shiftX,
    scale,
    '--ea-cover': book.colors.cover,
    '--ea-cover-type': book.colors.type,
    '--ea-spine': book.colors.spine
  } as MotionStyle

  const closeBook = useCallback(() => {
    setOpen(false)
    openness.set(0)
  }, [openness])

  useEffect(() => {
    if (!open) return
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeBook()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [open, closeBook])

  useEffect(() => {
    return () => {
      if (swapRef.current) window.clearTimeout(swapRef.current)
    }
  }, [])

  const handleClick = () => {
    peek.set(0)

    if (!open) {
      setOpen(true)
      if (reduceMotion) springOpen.jump(1)
      openness.set(1)
      return
    }

    closeBook()
    if (reduceMotion) springOpen.jump(0)

    swapRef.current = window.setTimeout(
      () => {
        setCycled(true)
        setIndex(current => (current + 1) % BOOKS.length)
      },
      reduceMotion ? 0 : 650
    )
  }

  useEffect(() => {
    if (!started || hovered || open || reduceMotion || !onScreen || BOOKS.length <= 1) return

    const shown = shownRef.current?.index === index ? shownRef.current.ms : 0
    const begun = performance.now() - shown

    const timer = window.setTimeout(
      () => {
        setCycled(true)
        setIndex(current => (current + 1) % BOOKS.length)
      },
      Math.max(0, MOTION.bookCycle * 1000 - shown)
    )

    return () => {
      shownRef.current = { index, ms: performance.now() - begun }
      window.clearTimeout(timer)
    }
  }, [started, hovered, open, reduceMotion, onScreen, index, BOOKS.length, MOTION.bookCycle])

  useEffect(() => {
    shownRef.current = null
  }, [hovered, open])

  const handlePointerEnter = () => {
    setHovered(true)
    if (turnActive && !open) peek.set(1)
  }

  const handlePointerMove = (event: ReactPointerEvent<HTMLButtonElement>) => {
    if (!turnActive) return
    const rect = event.currentTarget.getBoundingClientRect()
    pointerX.set(((event.clientX - rect.left) / rect.width) * 2 - 1)
    pointerY.set(((event.clientY - rect.top) / rect.height) * 2 - 1)
  }

  const handlePointerLeave = () => {
    setHovered(false)
    pointerX.set(0)
    pointerY.set(0)
    peek.set(0)
  }

  return (
    <figure className='ea-book'>
      <m.button
        type='button'
        aria-expanded={open}
        aria-label={`${open ? BOOK_CARD.close : BOOK_CARD.open} ${book.title}`}
        className='ea-book-frame block w-full overflow-hidden'
        initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
        animate={started ? { clipPath: 'inset(0% 0% 0% 0%)' } : undefined}
        transition={reveal(reduceMotion, delays.book, 1.05)}
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onClick={handleClick}
      >
        <span aria-hidden className='ea-book-stage'>
          <m.span className='ea-book-shadow' style={{ scaleX: shadowScale }} />

          <AnimatePresence initial={false}>
            <m.span
              key={index}
              className='ea-book-slot'
              initial={{ transform: 'translateX(100%)' }}
              animate={{ transform: 'translateX(0%)' }}
              exit={{ transform: 'translateX(-100%)' }}
              transition={reduceMotion ? { duration: 0 } : { duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
            >
              <m.span
                className='ea-book-3d'
                style={coverStyle}
                initial={cycled ? false : { y: '18%', opacity: 0 }}
                animate={started ? { y: '0%', opacity: 1 } : undefined}
                transition={reveal(reduceMotion, delays.book + 0.35, 1.1)}
              >
                <span className='ea-book-back' />
                <span className='ea-book-edge' />
                <span className='ea-book-spine'>
                  <span>{book.title}</span>
                </span>
                <span className='ea-book-page'>
                  <span className='ea-book-page-text'>{book.text}</span>
                  <span className='ea-book-folio'>{BOOK_CARD.folio}</span>
                </span>
                <span className='ea-book-hinge'>
                  <m.span className='ea-book-cover' style={{ rotateY: coverRotate }}>
                    <span className='ea-book-cover-front'>
                      <CoverArt className='ea-book-art' />
                      <span className='ea-book-title font-ea-display'>
                        {book.coverLines.map(line => (
                          <span key={line} className='block'>
                            {line}
                          </span>
                        ))}
                      </span>
                      <span className='ea-book-byline'>
                        <span>{`${NAME.first} ${NAME.last}`.trim()}</span>
                      </span>
                    </span>
                    <span className='ea-book-cover-inside'>
                      <span className='ea-book-page-chapter'>{book.chapter}</span>
                      <span className='ea-book-inside-title font-ea-display'>{book.chapterTitle}</span>
                    </span>
                  </m.span>
                </span>
              </m.span>
            </m.span>
          </AnimatePresence>
        </span>
      </m.button>

      <p className='sr-only' aria-live='polite'>
        {open ? `${book.title}. ${book.chapter}: ${book.chapterTitle}. ${book.text}` : ''}
      </p>

      <figcaption className='ea-book-caption flex items-center gap-2 sm:gap-3'>
        <m.span
          className='ea-book-label text-ea-ink mr-auto shrink-0 text-[13px] sm:text-[15px] font-medium whitespace-nowrap'
          initial={{ opacity: 0, transform: 'translateX(-12px)' }}
          animate={started ? { opacity: 1, transform: 'translateX(0px)' } : undefined}
          transition={reveal(reduceMotion, delays.book + 0.45, 0.8)}
        >
          <m.span
            key={index}
            className='block'
            initial={{ opacity: 0, transform: 'translateY(6px)' }}
            animate={{ opacity: 1, transform: 'translateY(0px)' }}
          >
            {book.label}
          </m.span>
        </m.span>

        <m.span
          className='ea-book-topics text-ea-muted min-w-0 truncate text-[11.5px] sm:text-[13px] whitespace-nowrap'
          initial={{ opacity: 0 }}
          animate={started ? { opacity: 1 } : undefined}
          transition={reveal(reduceMotion, delays.book + 0.6, 0.8)}
        >
          <m.span
            key={index}
            className='block'
            initial={{ opacity: 0, transform: 'translateY(6px)' }}
            animate={{ opacity: 1, transform: 'translateY(0px)' }}
          >
            {book.topics.map((topic, position) => (
              <Fragment key={topic}>
                {position > 0 && (
                  <span aria-hidden className='text-ea-accent'>
                    {' / '}
                  </span>
                )}
                {topic}
              </Fragment>
            ))}
          </m.span>
        </m.span>

        <m.a
          href={BOOK_CARD.href}
          aria-label={`Read about ${book.title}`}
          className='ea-book-arrow relative shrink-0 rounded-full after:absolute after:-inset-2'
          initial={{ transform: 'scale(0) rotate(-90deg)' }}
          animate={started ? { transform: 'scale(1) rotate(0deg)' } : undefined}
          transition={reveal(reduceMotion, delays.book + 0.7, 0.7)}
          onClick={e => {
            if (ON_BOOK_LINK_CLICK) {
              e.preventDefault()
              ON_BOOK_LINK_CLICK(book)
            }
          }}
        >
          <span className='ea-cta-mark ea-cta-diagonal'>
            <ArrowUpRightIcon aria-hidden className='ea-cta-arrow ea-cta-arrow-out' strokeWidth={2} />
            <ArrowUpRightIcon aria-hidden className='ea-cta-arrow ea-cta-arrow-in' strokeWidth={2} />
          </span>
        </m.a>
      </figcaption>
    </figure>
  )
}

const DEPTH_SPRING = { stiffness: 50, damping: 18, mass: 0.9 }
const SPOT_SPRING = { stiffness: 380, damping: 36, mass: 0.6 }

const HeroSection = () => {
  const {
    BOOKS,
    IMAGES,
    LETTER: letter,
    MOTION,
    NAME,
    REDUCED,
    SHOW_SPLASH,
    SHOW_NAVBAR,
    SHOW_CUSTOM_CURSOR,
    ENABLE_INK_SPOTLIGHT,
    HEADING_TAG,
    READY
  } = useElias()

  const [opened, setOpened] = useState(!SHOW_SPLASH)
  const [spotReady, setSpotReady] = useState(false)
  const [onScreen, setOnScreen] = useState(true)

  const sectionRef = useRef<HTMLElement>(null)
  const canvasRef = useRef<HTMLDivElement>(null)
  const spotOpenRef = useRef(false)

  const reduceMotion = useReduce()
  const finePointer = useMediaQuery(MEDIA.finePointer)
  const composition = useMediaQuery(MEDIA.composition)
  const mediaReduced = useMediaQuery(MEDIA.reducedMotion)
  const prefersReduced = REDUCED ?? mediaReduced

  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const depthX = useSpring(pointerX, DEPTH_SPRING)
  const depthY = useSpring(pointerY, DEPTH_SPRING)

  const firstX = useTransform(depthX, value => value * -MOTION.depth.first)
  const firstY = useTransform(depthY, value => value * -MOTION.depth.first * 0.4)
  const lastX = useTransform(depthX, value => value * -MOTION.depth.last)
  const lastY = useTransform(depthY, value => value * -MOTION.depth.last * 0.3)
  const portraitX = useTransform(depthX, value => value * MOTION.depth.portrait)

  const spotX = useMotionValue(0)
  const spotY = useMotionValue(0)
  const spotRadius = useMotionValue(0)
  const spotCentreX = useSpring(spotX, SPOT_SPRING)
  const spotCentreY = useSpring(spotY, SPOT_SPRING)
  const spotXVar = useMotionTemplate`${spotCentreX}px`
  const spotYVar = useMotionTemplate`${spotCentreY}px`
  const spotRadiusVar = useMotionTemplate`${spotRadius}px`

  const { delays, spotlight } = MOTION
  const depthActive = finePointer && !reduceMotion
  const spotActive = ENABLE_INK_SPOTLIGHT && depthActive && composition && spotReady
  const started = (opened && READY) || prefersReduced
  const cursorActive = SHOW_CUSTOM_CURSOR && finePointer && !prefersReduced

  const spotStyle = {
    '--ea-spot-x': spotXVar,
    '--ea-spot-y': spotYVar,
    '--ea-spot-r': spotRadiusVar
  } as MotionStyle

  useEffect(() => {
    if (!started) return
    const timer = window.setTimeout(() => setSpotReady(true), spotlight.readyAfter * 1000)
    return () => window.clearTimeout(timer)
  }, [started, spotlight.readyAfter])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    let visible = true
    const update = () => setOnScreen(visible && !document.hidden)
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      update()
    })

    observer.observe(section)
    document.addEventListener('visibilitychange', update)

    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', update)
    }
  }, [])

  const handleSplashOpen = useCallback(() => setOpened(true), [])

  const handlePointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    if (!ENABLE_INK_SPOTLIGHT || !depthActive) return

    pointerX.set((event.clientX / window.innerWidth) * 2 - 1)
    pointerY.set((event.clientY / window.innerHeight) * 2 - 1)

    if (!spotActive || !canvasRef.current) return

    const rect = canvasRef.current.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top

    if (!spotOpenRef.current) {
      spotOpenRef.current = true
      if (spotRadius.get() < 1) {
        spotCentreX.jump(x)
        spotCentreY.jump(y)
      }
      animate(spotRadius, spotlight.radius, { duration: 0.6, ease: EASE })
    }

    spotX.set(x)
    spotY.set(y)
  }

  const handlePointerLeave = () => {
    if (!ENABLE_INK_SPOTLIGHT) return
    pointerX.set(0)
    pointerY.set(0)
    spotOpenRef.current = false
    animate(spotRadius, 0, { duration: 0.45, ease: EASE })
  }

  const HeadingTag = HEADING_TAG

  return (
    <section
      ref={sectionRef}
      aria-label={`${NAME.first} ${NAME.last}`}
      className={cn(
        'ea-hero bg-ea-page text-ea-ink font-ea-sans relative',
        cursorActive && 'ea-has-cursor',
        !SHOW_NAVBAR && 'ea-no-navbar'
      )}
      onPointerMove={ENABLE_INK_SPOTLIGHT ? handlePointerMove : undefined}
      onPointerLeave={ENABLE_INK_SPOTLIGHT ? handlePointerLeave : undefined}
    >
      {ENABLE_INK_SPOTLIGHT && <AuthorInkFilters />}
      {cursorActive && <InkCursor />}
      {SHOW_SPLASH && !prefersReduced && <InkSplash onOpen={handleSplashOpen} />}

      <IntroContext.Provider value={started}>
        {SHOW_NAVBAR && <HeroNavbar />}

        <div className='ea-wrap ea-stage'>
          <m.div
            ref={canvasRef}
            className={cn('ea-canvas', !IMAGES.portrait && 'ea-no-portrait')}
            style={spotActive ? spotStyle : undefined}
          >
            <div className='ea-figure'>
              <div className='ea-layer ea-layer-name ea-layer-base'>
                <HeadingTag className='ea-name font-ea-display font-black uppercase'>
                  <span className='sr-only'>{`${NAME.first} ${NAME.last}`}</span>

                  <m.span
                    className='ea-name-first text-ea-accent'
                    style={ENABLE_INK_SPOTLIGHT ? { x: firstX, y: firstY } : undefined}
                  >
                    <MaskedWord text={NAME.first} delay={delays.first} from='below' />
                  </m.span>
                  <m.span
                    className='ea-name-last text-ea-ink'
                    style={ENABLE_INK_SPOTLIGHT ? { x: lastX, y: lastY } : undefined}
                  >
                    <MaskedWord text={NAME.last} delay={delays.last} from='above' reverse />
                  </m.span>
                </HeadingTag>
              </div>

              {spotActive && (
                <div aria-hidden className='ea-layer ea-layer-name ea-layer-ink'>
                  <div className='ea-name font-ea-display font-black uppercase'>
                    <m.span className='ea-name-first ea-ink-first' style={{ x: firstX, y: firstY }}>
                      {NAME.first}
                    </m.span>
                    <m.span className='ea-name-last ea-ink-last' style={{ x: lastX, y: lastY }}>
                      {NAME.last}
                    </m.span>
                  </div>
                </div>
              )}

              {IMAGES.portrait && (
                <div className='ea-layer ea-layer-portrait ea-layer-base'>
                  <m.img
                    src={IMAGES.portrait.src}
                    alt={IMAGES.portrait.alt}
                    width={IMAGES.portrait.width}
                    height={IMAGES.portrait.height}
                    fetchPriority='high'
                    decoding='async'
                    className='ea-portrait origin-bottom'
                    style={{ x: portraitX }}
                    initial={{ clipPath: 'inset(100% 0% 0% 0%)', scale: 1.06 }}
                    animate={started ? { clipPath: 'inset(0% 0% 0% 0%)', scale: 1 } : undefined}
                    transition={reveal(reduceMotion, delays.portrait, 1.3)}
                  />
                </div>
              )}

              {spotActive && IMAGES.portrait && (
                <div aria-hidden className='ea-layer ea-layer-portrait ea-layer-ink'>
                  <m.img
                    src={IMAGES.portrait.src}
                    alt=''
                    width={IMAGES.portrait.width}
                    height={IMAGES.portrait.height}
                    decoding='async'
                    className='ea-portrait ea-ink-portrait'
                    style={{ x: portraitX }}
                  />
                </div>
              )}
            </div>

            <AuthorIntro />
            <OnScreenContext.Provider value={onScreen}>
              {letter.messages.length > 0 && <TomorrowLetter />}
              {BOOKS.length > 0 && <FeaturedBook />}
            </OnScreenContext.Provider>
            <SocialLinks />
          </m.div>
        </div>
      </IntroContext.Provider>
    </section>
  )
}

/* ----------------------------- Root ----------------------------- */

const FILL = { width: '100%' } as const

const BLOCK_CSS = `/* Theme tokens of the block, scoped to [data-slot='elias'] */
[data-slot='elias'],
[data-slot='elias'] .ea-hero {
  --color-ea-page: #f6f4f0;
  --color-ea-accent: #ff4829;
  --color-ea-ink: #171412;
  --color-ea-muted: #77716e;
  --color-ea-paper: #efe9df;
  --color-ea-sheet: #fbf9f5;
  --color-ea-sheet-ink: #171412;

  --font-ea-display: var(--font-display, 'Bricolage Grotesque', 'Inter', ui-sans-serif, system-ui, sans-serif);
  --font-ea-sans: var(--font-sans, 'Plus Jakarta Sans', ui-sans-serif, system-ui, sans-serif);
  --font-ea-mono: var(--font-mono, 'JetBrains Mono', ui-monospace, 'Courier New', monospace);
}

[data-slot='elias'][data-theme='dark'],
[data-slot='elias'][data-theme='dark'] .ea-hero {
  --color-ea-page: #09090b;
  --color-ea-accent: #f48c68;
  --color-ea-teal: #80b3ad;
  --color-ea-blue: #3c9bf2;
  --color-ea-ink: #fafafa;
  --color-ea-muted: #a1a1aa;
  --color-ea-paper: #121216;
  --color-ea-sheet: #141418;
  --color-ea-sheet-ink: #fafafa;
}

[data-slot='elias'][data-theme='light'],
[data-slot='elias'][data-theme='light'] .ea-hero {
  --color-ea-page: #fafafa;
  --color-ea-accent: #d4653d;
  --color-ea-teal: #2f6f68;
  --color-ea-blue: #1b6ec2;
  --color-ea-ink: #09090b;
  --color-ea-muted: #52525b;
  --color-ea-paper: #f1f1f3;
  --color-ea-sheet: #ffffff;
  --color-ea-sheet-ink: #09090b;
}

@layer utilities {
  .bg-ea-page { background-color: var(--color-ea-page); }
  .bg-ea-ink { background-color: var(--color-ea-ink); }
  .bg-ea-accent { background-color: var(--color-ea-accent); }
  .text-ea-page { color: var(--color-ea-page); }
  .text-ea-page\\/70 { color: color-mix(in oklab, var(--color-ea-page) 70%, transparent); }
  .text-ea-ink { color: var(--color-ea-ink); }
  .text-ea-accent { color: var(--color-ea-accent); }
  .text-ea-muted { color: var(--color-ea-muted); }
  .border-ea-accent { border-color: var(--color-ea-accent); }
  .ring-ea-page { --tw-ring-color: var(--color-ea-page); }
  .font-ea-display { font-family: var(--font-ea-display); }
  .font-ea-sans { font-family: var(--font-ea-sans); }
  .font-ea-mono { font-family: var(--font-ea-mono); }
}

.ea-hero {
  --ea-gutter: 16px;
  --ea-nav-h: 84px;
  --ea-w: min(100% - 2 * var(--ea-gutter), 1152px);
  container-type: inline-size;
  overflow: clip;
}

.ea-hero.ea-no-navbar {
  padding-top: 4px;
}

@media (min-width: 640px) {
  .ea-hero { --ea-gutter: 32px; }
  .ea-hero.ea-no-navbar { padding-top: 12px; }
}

.ea-wrap {
  width: var(--ea-w);
  margin-inline: auto;
}

.ea-nav {
  container-type: inline-size;
  display: grid;
  grid-template-columns: repeat(4, auto);
  justify-content: space-between;
  align-items: center;
  row-gap: 6px;
  padding-block: 14px 6px;
}

.ea-nav-logo { grid-row: 1; grid-column: 1 / -1; justify-self: center; font-size: 28px; }
.ea-nav-cta { grid-row: 1; grid-column: 1 / -1; justify-self: end; }
.ea-nav-left, .ea-nav-right { display: contents; white-space: nowrap; }
.ea-nav-left > li, .ea-nav-right > li { grid-row: 2; }
.ea-nav-status { display: none; }

@media (max-width: 1023px) {
  .ea-nav-cta .ea-cta { gap: 0; padding: 4px; }
  .ea-nav-cta .ea-cta-label {
    position: absolute; width: 1px; height: 1px; overflow: hidden;
    clip-path: inset(50%); white-space: nowrap;
  }
}

.ea-roll { position: relative; display: inline-block; overflow: hidden; line-height: 1.25; }
.ea-roll > span { display: block; transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1); }
.ea-roll > span + span { position: absolute; inset: 0; transform: translateY(100%); }

@media (hover: hover) {
  .ea-nav-link:hover .ea-roll > span:first-child { transform: translateY(-100%); }
  .ea-nav-link:hover .ea-roll > span + span { transform: translateY(0); }
}

.ea-nav-link { font-size: clamp(12px, 3.4vw, 13px); letter-spacing: 0.06em; }
.ea-nav-link[aria-current='page']::before {
  content: ''; width: 6px; height: 6px; border-radius: 50%; background: currentColor;
}

@media (min-width: 640px) {
  .ea-nav {
    --ea-nav-u: calc(100cqw / 1280);
    --ea-nav-gap: clamp(16px, 2.6vw, 28px);
    grid-template-columns: 1fr auto 1fr;
    grid-template-areas: 'left logo right';
    justify-content: normal;
    height: var(--ea-nav-h);
    padding-block: 0;
  }
  .ea-nav-logo { grid-area: logo; font-size: clamp(26px, 29 * var(--ea-nav-u), 32px); }
  .ea-nav-left, .ea-nav-right { display: flex; }
  .ea-nav-left { grid-area: left; justify-self: end; gap: var(--ea-nav-gap); margin-right: var(--ea-nav-gap); }
  .ea-nav-right { grid-area: right; justify-self: start; gap: var(--ea-nav-gap); margin-left: var(--ea-nav-gap); }
  .ea-nav-cta { grid-area: right; }
  .ea-nav-link { font-size: clamp(13px, 14 * var(--ea-nav-u), 15px); }
}

@media (min-width: 1024px) {
  .ea-nav { --ea-nav-gap: clamp(36px, 64 * var(--ea-nav-u), 80px); }
}

@media (min-width: 1280px) {
  .ea-nav-status {
    grid-area: left; justify-self: start; display: inline-flex; align-items: center; gap: 8px;
    color: var(--color-ea-muted); font-size: 11px; font-weight: 600; letter-spacing: 0.18em;
    text-transform: uppercase; white-space: nowrap;
  }
  .ea-nav-status-dot {
    position: relative; width: 7px; height: 7px; margin-right: 2px; border-radius: 50%; background: var(--color-ea-accent);
  }
}

.ea-cta {
  --ea-cta-mark: 34px;
  position: relative; isolation: isolate; display: inline-flex; align-items: center; gap: 14px;
  height: 44px; padding-inline: 20px 5px; overflow: hidden;
  border: 1px solid color-mix(in srgb, var(--color-ea-ink) 35%, transparent);
  border-radius: 999px; color: var(--color-ea-ink); font-size: 12.5px; font-weight: 600;
  letter-spacing: 0.08em; text-transform: uppercase; white-space: nowrap;
  transition: color 0.35s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.35s cubic-bezier(0.16, 1, 0.3, 1);
}
.ea-cta::before {
  content: ''; position: absolute; z-index: -1; top: 50%; right: calc(5px + var(--ea-cta-mark) / 2);
  width: var(--ea-cta-mark); height: var(--ea-cta-mark);
  margin: calc(var(--ea-cta-mark) / -2) calc(var(--ea-cta-mark) / -2) 0 0;
  border-radius: 50%; background: var(--color-ea-ink); transform: scale(0);
  transition: transform 0.55s cubic-bezier(0.16, 1, 0.3, 1);
}
.ea-cta-mark {
  position: relative; display: grid; place-items: center;
  width: var(--ea-cta-mark); height: var(--ea-cta-mark); overflow: hidden; border-radius: 50%;
  background: var(--color-ea-ink); color: var(--color-ea-page);
  transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
}
.ea-cta-arrow { position: absolute; width: 44%; height: 44%; transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1); }
.ea-cta-arrow-in { transform: translateX(-160%); }
.ea-cta-diagonal .ea-cta-arrow-in { transform: translate(-160%, 160%); }
.ea-cta:disabled { opacity: 0.4; }

@media (hover: hover) {
  .ea-cta:not(:disabled):hover { border-color: var(--color-ea-ink); color: var(--color-ea-page); }
  .ea-cta:not(:disabled):hover::before { transform: scale(14); }
  .ea-cta:not(:disabled):hover .ea-cta-mark { transform: scale(1.06); }
  .ea-cta:not(:disabled):hover .ea-cta-arrow-out { transform: translateX(160%); }
  .ea-cta-diagonal:not(:disabled):hover .ea-cta-arrow-out { transform: translate(160%, -160%); }
  .ea-cta:not(:disabled):hover .ea-cta-arrow-in { transform: translate(0, 0); }
}

.ea-stage { padding-block: 10px 22px; }
.ea-canvas {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-areas: 'figure' 'intro' 'book' 'pad' 'socials';
  row-gap: 16px;
}

.ea-figure { grid-area: figure; position: relative; container-type: inline-size; }
.ea-layer { display: contents; }

.ea-ink-first, .ea-ink-last { color: var(--color-ea-accent); filter: url(#ea-ink-outline); }
.ea-ink-last { color: var(--color-ea-ink); }
.ea-ink-portrait { filter: url(#ea-ink-duotone); }

.ea-name {
  position: relative; display: flex; flex-direction: column; line-height: 0.9;
  --ea-mask-top: 0.015em; --ea-mask-bottom: 0.015em;
}
.ea-name-first, .ea-name-last { letter-spacing: 0.005em; }
.ea-letter-mask { clip-path: inset(var(--ea-mask-top) -0.15em var(--ea-mask-bottom) -0.15em); }

.ea-name-first { font-size: clamp(2.65rem, 16.5cqw, 4.6rem); }
.ea-name-last { align-self: flex-start; font-size: clamp(2.05rem, 12.2cqw, 3.45rem); }

.ea-figure::after {
  content: ''; display: block; width: 64cqw; height: 52cqw; margin: 3cqw 0 0 auto;
  border-radius: 10px 10px 0 0; background: var(--color-ea-paper);
}
.ea-no-portrait .ea-figure::after { display: none; }

.ea-portrait {
  position: absolute; z-index: 1; top: 9cqw; left: -3cqw;
  height: calc(100% - 9cqw); width: auto; max-width: none;
}

.ea-intro { grid-area: intro; }
.ea-intro-roles { display: flex; flex-wrap: wrap; gap: 0.35em 0.45em; font-size: 10px; letter-spacing: 0.1em; margin-bottom: 8px; }
.ea-intro-headline { font-size: clamp(1.22rem, 5.2vw, 1.65rem); line-height: 1.14; letter-spacing: -0.015em; margin-bottom: 10px; }
.ea-intro-rule { width: 44px; height: 2px; margin-bottom: 10px; }
.ea-intro-description { max-width: 42ch; font-size: 13px; line-height: 1.56; }

.ea-book { grid-area: book; width: 100%; }
.ea-book-frame {
  position: relative; width: 100%; height: clamp(172px, 45vw, 210px); border-radius: 12px;
  background: var(--color-ea-paper); border: 1px solid color-mix(in srgb, var(--color-ea-ink) 10%, transparent);
  container-type: size; cursor: pointer;
}
.ea-book-caption { margin-top: 8px; }
.ea-socials { grid-area: socials; padding-top: 2px; }

.ea-pad { grid-area: pad; position: relative; padding-inline: 2px; }
.ea-pad-inner { display: flex; flex-direction: column; height: 232px; }

.ea-letter-sheet, .ea-letter-envelope-view {
  position: relative; display: flex; flex: 1; flex-direction: column; height: 100%;
}
.ea-letter-sheet {
  padding: 16px 16px 14px;
  border-radius: 12px;
  background: var(--color-ea-sheet);
  border: 1px solid color-mix(in srgb, var(--color-ea-ink) 12%, transparent);
  box-shadow: 0 16px 36px -18px rgb(0 0 0 / 0.32);
  transform: rotate(-0.8deg);
}
.ea-letter-eyebrow {
  padding-right: 58px; color: var(--color-ea-teal, var(--color-ea-muted)); font-size: 10px;
  font-weight: 600; letter-spacing: 0.16em; text-transform: uppercase;
}
.ea-letter-stamp {
  position: absolute; top: 10px; right: 10px; display: grid; place-items: center;
  width: 48px; height: 48px; padding: 0 0 0 0.1em;
  border: 1.5px solid var(--color-ea-accent); border-radius: 50%; color: var(--color-ea-accent);
  font-size: 7px; font-weight: 700; line-height: 1.2; text-align: center;
  letter-spacing: 0.11em; text-transform: uppercase; transform: rotate(12deg);
  opacity: 0.56;
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.25s, color 0.25s, opacity 0.35s;
}
.ea-letter-stamp.is-ready { opacity: 1; }
.ea-letter-stamp.is-pressed {
  background: var(--color-ea-accent); color: #09090b; transform: rotate(0deg) scale(0.86);
}
.ea-letter-greeting {
  display: block; margin-top: 10px; color: var(--color-ea-sheet-ink);
  font-family: var(--font-ea-mono); font-size: 12.5px;
}
.ea-letter-field {
  flex: 1; width: 100%; margin-top: 5px; padding: 0; border: 0; overflow: hidden;
  background: transparent; color: var(--color-ea-sheet-ink); font-family: var(--font-ea-mono);
  font-size: 12px; line-height: 1.55;
}
.ea-letter-read { white-space: pre-wrap; }
.ea-letter-caret {
  display: inline-block; width: 0.55em; height: 1.1em; margin-left: 2px;
  background: var(--color-ea-teal, var(--color-ea-accent)); vertical-align: -0.2em;
  animation: ea-caret 1s steps(2, jump-none) infinite;
}
@keyframes ea-caret { 50% { opacity: 0; } }

.ea-letter-meta {
  margin-top: auto; padding-top: 8px; color: var(--color-ea-muted); font-size: 10px;
  font-weight: 500; letter-spacing: 0.15em; text-transform: uppercase;
}

.ea-letter-envelope-view { align-items: center; justify-content: center; gap: 12px; text-align: center; }
.ea-letter-envelope-view .ea-letter-eyebrow { padding-right: 0; }

.ea-envelope {
  position: relative; display: block; width: min(100%, 260px); aspect-ratio: 1.62;
  border-radius: 6px; background: #d4d4d8;
  box-shadow: 0 18px 34px -18px rgb(0 0 0 / 0.5);
  container-type: inline-size; perspective: 900px;
}
.ea-envelope > span { position: absolute; }
.ea-envelope-letter {
  inset: 6% 7% auto; height: 86%; border-radius: 3px;
  background:
    repeating-linear-gradient(to bottom, transparent 0 9cqw, rgb(24 24 27 / 0.22) 9cqw 9.6cqw) 12% 22% / 62% 40% no-repeat,
    #fafafa;
  box-shadow: 0 2px 6px rgb(0 0 0 / 0.15);
}
.ea-envelope-side { inset: 0; border-radius: 6px; background: #e4e4e7; }
.ea-envelope-left { clip-path: polygon(0 0, 52% 56%, 0 100%); }
.ea-envelope-right { clip-path: polygon(100% 0, 48% 56%, 100% 100%); }
.ea-envelope-bottom { inset: 0; border-radius: 6px; background: #f4f4f5; clip-path: polygon(0 100%, 50% 47%, 100% 100%); }
.ea-envelope-flap { inset: 0 0 auto; height: 60%; transform-origin: top center; }
.ea-envelope-flap-shape {
  position: absolute; inset: 0; border-radius: 6px 6px 0 0;
  background: linear-gradient(to bottom, #d4d4d8, #e4e4e7);
  clip-path: polygon(0 0, 100% 0, 50% 100%);
}
.ea-wax-seal {
  top: 60%; left: 50%; display: grid; place-items: center; width: 17cqw; aspect-ratio: 1;
  margin: -8.5cqw 0 0 -8.5cqw; border-radius: 50%;
  background: radial-gradient(circle at 35% 30%, #f48c68, #d4653d 68%, #9e3d1e);
  color: #ffffff; font-size: 7.2cqw; font-weight: 900; line-height: 1;
}
.ea-postmark {
  right: 7%; bottom: 9%; display: grid; place-items: center; align-content: center;
  width: 23cqw; aspect-ratio: 1; border: 0.5cqw solid #2f6f68; border-radius: 50%;
  color: #2f6f68; font-size: 2.6cqw; font-weight: 700; line-height: 1.35;
  letter-spacing: 0.16em; text-transform: uppercase; opacity: 0.88;
}
.ea-postmark::before { content: ''; position: absolute; inset: 7%; border: 0.25cqw solid currentColor; border-radius: 50%; }
.ea-postmark::after {
  content: ''; position: absolute; top: 30%; right: 100%; width: 26cqw; height: 40%;
  background: repeating-linear-gradient(to bottom, currentColor 0 0.4cqw, transparent 0.4cqw 2.2cqw);
  opacity: 0.7;
}
.ea-postmark-date { font-family: var(--font-ea-mono); font-weight: 400; letter-spacing: 0.04em; }

/* Tablet autofit layout (640px - 1023px) */
@media (min-width: 640px) {
  .ea-stage { padding-block: 24px 40px; }
  .ea-canvas {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    grid-template-areas:
      'figure figure'
      'intro book'
      'pad pad'
      'socials socials';
    column-gap: 28px;
    row-gap: 26px;
    align-items: start;
  }
  .ea-name-first { font-size: clamp(3.4rem, 15cqw, 6rem); }
  .ea-name-last { font-size: clamp(2.8rem, 11.5cqw, 4.8rem); }
  .ea-intro-roles { font-size: 11px; letter-spacing: 0.14em; margin-bottom: 12px; }
  .ea-intro-headline { font-size: clamp(1.35rem, 3.2vw, 1.8rem); margin-bottom: 14px; }
  .ea-intro-rule { width: 52px; margin-bottom: 14px; }
  .ea-intro-description { font-size: 14px; line-height: 1.62; }
  .ea-book-frame { height: 235px; }
  .ea-pad-inner { height: auto; min-height: 236px; }
  .ea-letter-stamp { width: 64px; height: 64px; font-size: 8.5px; top: 14px; right: 14px; }
  .ea-letter-sheet { padding: 22px 24px 18px; }
  .ea-letter-greeting { margin-top: 14px; font-size: 14px; }
  .ea-letter-field { font-size: 14px; line-height: 1.62; }
}

/* Desktop & Windows autofit layout (>= 1024px — guaranteed clean fit across 1024px, 1280x720, 1366x768, 1920x1080 & 125%-150% DPI) */
@media (min-width: 1024px) {
  .ea-stage {
    padding-block: clamp(20px, 3svh, 40px) clamp(24px, 4svh, 44px);
  }
  .ea-canvas.ea-no-portrait {
    grid-template-columns: minmax(0, 1.05fr) minmax(0, 1.15fr);
    grid-template-areas:
      'figure book'
      'intro pad'
      'socials pad';
    column-gap: clamp(28px, 3.5vw, 52px);
    row-gap: clamp(20px, 2.8svh, 32px);
    align-items: start;
  }
  .ea-canvas.ea-no-portrait .ea-figure {
    align-self: center;
  }
  .ea-canvas.ea-no-portrait .ea-name {
    line-height: 0.88;
  }
  .ea-canvas.ea-no-portrait .ea-name-first {
    font-size: clamp(3.6rem, 15cqw, 6.8rem);
  }
  .ea-canvas.ea-no-portrait .ea-name-last {
    font-size: clamp(2.6rem, 11.4cqw, 5.1rem);
    align-self: flex-start;
    padding-left: 0;
  }
  .ea-canvas.ea-no-portrait .ea-book {
    width: 100%;
    max-width: 440px;
    justify-self: end;
  }
  .ea-canvas.ea-no-portrait .ea-book-frame {
    height: 248px;
  }
  .ea-canvas.ea-no-portrait .ea-intro {
    max-width: 430px;
  }
  .ea-canvas.ea-no-portrait .ea-intro-headline {
    font-size: clamp(1.5rem, 2.1vw, 1.95rem);
  }
  .ea-canvas.ea-no-portrait .ea-pad {
    height: 100%;
    align-self: stretch;
  }
  .ea-canvas.ea-no-portrait .ea-pad-inner {
    min-height: 248px;
    height: 100%;
  }
  .ea-canvas.ea-no-portrait .ea-letter-sheet {
    padding: 24px 26px 20px;
    transform: rotate(-0.8deg);
  }
  .ea-canvas.ea-no-portrait .ea-letter-field {
    font-size: 14.5px;
  }
  .ea-canvas.ea-no-portrait .ea-socials {
    align-self: end;
  }
}

.ea-link { position: relative; }
.ea-book-arrow .ea-cta-mark { --ea-cta-mark: 26px; }

@media (hover: hover) {
  .ea-link::after {
    content: ''; position: absolute; inset-inline: 0; bottom: calc(50% - 0.95em); height: 1px;
    background: currentColor; transform: scaleX(0); transform-origin: right;
    transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
  }
  .ea-link:hover::after { transform: scaleX(1); transform-origin: left; }
  .ea-book:hover .ea-book-arrow .ea-cta-arrow-out { transform: translate(160%, -160%); }
  .ea-book:hover .ea-book-arrow .ea-cta-arrow-in { transform: translate(0, 0); }
}

.ea-splash-name { width: min(88vw, 130svh); max-height: 70%; height: auto; overflow: visible; }
@media (prefers-reduced-motion: reduce) { .ea-splash { display: none; } }

.ea-has-cursor, .ea-has-cursor * { cursor: none; }

.ea-book-slot { position: absolute; inset: 0; display: grid; place-items: center; transform-style: preserve-3d; }
.ea-book-stage { position: absolute; inset: 0; text-align: left; display: grid; place-items: center; perspective: 900px; }
.ea-book-shadow {
  position: absolute; bottom: 9cqh; width: 46cqh; height: 7cqh; border-radius: 50%;
  background: radial-gradient(closest-side, rgb(0 0 0 / 0.32), transparent);
}
.ea-book-3d {
  --ea-book-depth: 9cqh; position: relative; display: block; height: 74cqh; aspect-ratio: 0.72; transform-style: preserve-3d;
}
.ea-book-3d > span { position: absolute; }
.ea-book-back {
  display: block; inset: 0; border-radius: 2px 5px 5px 2px;
  background: color-mix(in srgb, var(--ea-cover, #171412) 78%, black);
  transform: translateZ(calc(var(--ea-book-depth) / -2));
}
.ea-book-edge {
  display: block; top: 2%; right: 0; width: var(--ea-book-depth); height: 96%;
  background: repeating-linear-gradient(to right, #f3eee6 0 1.5px, #ddd5c8 1.5px 2.5px);
  transform: translateX(50%) rotateY(90deg);
}
.ea-book-spine {
  top: 0; left: 0; width: var(--ea-book-depth); height: 100%; display: grid; place-items: center; overflow: hidden;
  background: var(--ea-spine, var(--color-ea-accent));
  transform: translateX(-50%) rotateY(-90deg);
}
.ea-book-spine > span {
  color: var(--ea-cover-type, var(--color-ea-ink)); font-size: 3.4cqh; font-weight: 600;
  letter-spacing: 0.08em; text-transform: uppercase; white-space: nowrap; transform: rotate(90deg);
}
.ea-book-page {
  inset: 2% 3% 2% 0; display: flex; flex-direction: column; justify-content: center; gap: 2.5cqh;
  padding: 0 10% 0 14%;
  background: linear-gradient(to right, rgb(23 20 18 / 0.12), transparent 14%), #fbf9f5;
  transform: translateZ(calc(var(--ea-book-depth) / 2 - 2px));
}
.ea-book-page-chapter { color: #52525b; font-size: 3cqh; font-weight: 600; letter-spacing: 0.16em; text-transform: uppercase; }
.ea-book-page-text {
  color: #18181b; font-size: 3.5cqh; line-height: 1.45;
  display: -webkit-box; -webkit-line-clamp: 6; -webkit-box-orient: vertical; overflow: hidden;
}
.ea-book-folio { position: absolute; bottom: 6%; left: 0; right: 0; color: #71717a; font-size: 3cqh; text-align: center; }

.ea-book-hinge { inset: 0; transform: translateZ(calc(var(--ea-book-depth) / 2)); transform-style: preserve-3d; }
.ea-book-cover { position: absolute; inset: 0; transform-origin: left center; transform-style: preserve-3d; }
.ea-book-cover-front, .ea-book-cover-inside {
  position: absolute; inset: 0; display: flex; flex-direction: column; backface-visibility: hidden;
}
.ea-book-cover-front {
  justify-content: space-between; padding: 11% 10% 9%; border-radius: 2px 5px 5px 2px; overflow: hidden;
  background: var(--ea-cover, var(--color-ea-ink)); color: var(--ea-cover-type, var(--color-ea-page));
  box-shadow: inset 3px 0 0 rgb(255 255 255 / 0.25);
}
.ea-book-cover-inside {
  justify-content: center; gap: 2.5cqh; padding: 0 12%; border-radius: 5px 2px 2px 5px;
  background: linear-gradient(to left, rgb(23 20 18 / 0.12), transparent 14%), #fbf9f5;
  transform: rotateY(180deg);
}
.ea-book-inside-title {
  color: #09090b; font-size: 7.5cqh; font-weight: 900; line-height: 0.95; letter-spacing: -0.02em; text-transform: uppercase;
}
.ea-book-title {
  font-size: 9cqh; font-weight: 900; line-height: 0.92; letter-spacing: -0.02em; text-transform: uppercase;
}
.ea-book-byline {
  display: flex; align-items: flex-end; justify-content: space-between;
  font-size: 2.8cqh; font-weight: 600; letter-spacing: 0.22em; text-transform: uppercase;
}
.ea-book-art { position: absolute; inset: 0; width: 100%; height: 100%; border-radius: inherit; }
.ea-book-title, .ea-book-byline { position: relative; }

@keyframes ea-breathe {
  0% { opacity: 0.55; transform: scale(1); }
  70%, 100% { opacity: 0; transform: scale(3); }
}

@media (prefers-reduced-motion: reduce) {
  .ea-nav-status-dot::after, .ea-letter-caret { animation: none; }
}
`

const Elias = ({
  brand = { name: '', href: '#' },
  navLinks = { left: [], right: [] },
  navCta,
  navStatus = { label: '', detail: '' },
  name = { first: '', last: '' },
  intro = { roles: [], headline: [], description: '' },
  portrait,
  books = [],
  bookCard = { href: '#', open: 'Open', close: 'Close and show the next book', folio: '1' },
  letter,
  socialLinks = [],
  motion,
  splash,
  reducedMotion,
  showSplash = false,
  showNavbar = true,
  showCustomCursor = true,
  enableInkSpotlight = false,
  headingTag = 'h1',
  theme = 'editorial',
  onBookLinkClick,
  onSocialLinkClick,
  ready = true,
  className
}: EliasProps) => {
  const value: EliasContextValue = {
    BRAND: brand,
    NAV_LINKS: navLinks,
    NAV_CTA: navCta,
    NAV_STATUS: navStatus,
    NAME: name,
    INTRO: intro,
    IMAGES: { portrait },
    BOOKS: books,
    BOOK_CARD: bookCard,
    LETTER: letter ?? EMPTY_LETTER,
    SOCIAL_LINKS: socialLinks,
    MOTION: {
      ...DEFAULT_MOTION,
      ...motion,
      delays: { ...DEFAULT_MOTION.delays, ...motion?.delays },
      depth: { ...DEFAULT_MOTION.depth, ...motion?.depth },
      letter: { ...DEFAULT_MOTION.letter, ...motion?.letter },
      spotlight: { ...DEFAULT_MOTION.spotlight, ...motion?.spotlight },
      cursor: { ...DEFAULT_MOTION.cursor, ...motion?.cursor }
    },
    SPLASH: { ...DEFAULT_SPLASH, ...splash },
    REDUCED: reducedMotion,
    SHOW_SPLASH: showSplash,
    SHOW_NAVBAR: showNavbar,
    SHOW_CUSTOM_CURSOR: showCustomCursor,
    ENABLE_INK_SPOTLIGHT: enableInkSpotlight,
    HEADING_TAG: headingTag,
    READY: ready,
    ON_BOOK_LINK_CLICK: onBookLinkClick,
    ON_SOCIAL_LINK_CLICK: onSocialLinkClick
  }

  return (
    <EliasContext.Provider value={value}>
      <LazyMotion features={domAnimation}>
        <style>{BLOCK_CSS}</style>
        <div
          data-slot='elias'
          data-theme={theme}
          className={cn('bg-ea-page', className)}
          style={FILL}
        >
          <HeroSection />
        </div>
      </LazyMotion>
    </EliasContext.Provider>
  )
}

export { Elias }
export default Elias
