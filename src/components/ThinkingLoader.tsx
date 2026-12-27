import { useEffect, useLayoutEffect, useRef, useState } from 'react';

/*
 * ThinkingLoader — adapted from flohoeller/affectui (MIT License).
 * Single self-contained status pill for AI generation states:
 * an eight-ray spinner and a shimmering label that smoothly rolls through
 * phases, gliding to each new width, then settling on a check mark when done.
 * Tuned for MedChamp V2 Pastel Light & Midnight Dark themes.
 */

export type ThinkingLoaderProps = {
  /** Labels to walk through sequentially */
  phases?: string[];
  /** Time per phase in ms */
  interval?: number;
  /** Control active phase index explicitly */
  phase?: number;
  /** Loop back to the first phase after reaching the last */
  loop?: boolean;
  /** Switch spinner to check mark and show doneLabel */
  done?: boolean;
  /** Label shown when done — string or formatter receiving elapsed seconds */
  doneLabel?: string | ((seconds: number) => string);
  size?: 'sm' | 'md';
  /** "pill" renders a bordered capsule; "plain" renders inline spinner + label */
  variant?: 'pill' | 'plain';
  className?: string;
};

const DEFAULT_PHASES = [
  'Reading context',
  'Structuring questions',
  'Checking MBBS format',
  'Finalizing drafts',
];
const RAYS = Array.from({ length: 8 }, (_, i) => i);

const formatElapsed = (s: number) => {
  if (s < 60) return `${s}s`;
  const m = Math.floor(s / 60);
  if (m < 60) return `${m}m ${s % 60}s`;
  const h = Math.floor(m / 60);
  return h < 24
    ? `${h}h ${String(m % 60).padStart(2, '0')}m`
    : `${Math.floor(h / 24)}d ${h % 24}h`;
};

const THINKING_LOADER_CSS = `
.mc-tl {
  --mc-tl-ease: cubic-bezier(0.22, 1, 0.36, 1);
  --mc-tl-ink: #13294B;
  --mc-tl-text: #3C587A;
  --mc-tl-ray: #4F86E8;
  --mc-tl-bg: #EEF6FF;
  --mc-tl-line: #BED9F7;
  --mc-tl-shine: rgba(29, 78, 216, 0.92);
  --mc-tl-done: #266042;
  --mc-tl-h: 34px;
  --mc-tl-font: 12.5px;
  --mc-tl-icon: 14px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  box-sizing: border-box;
  height: var(--mc-tl-h);
  padding: 0 14px 0 11px;
  border-radius: 999px;
  background: var(--mc-tl-bg);
  box-shadow: inset 0 0 0 1px var(--mc-tl-line), 0 2px 8px -4px rgba(37, 99, 235, 0.16);
  color: var(--mc-tl-text);
  font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  font-size: var(--mc-tl-font);
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.005em;
  max-width: 100%;
  vertical-align: middle;
  -webkit-font-smoothing: antialiased;
}
.mc-tl[data-size="sm"] {
  --mc-tl-h: 28px;
  --mc-tl-font: 12px;
  --mc-tl-icon: 13px;
  gap: 7px;
  padding: 0 11px 0 9px;
}
.mc-tl[data-variant="plain"] {
  padding: 0;
  height: auto;
  background: none;
  box-shadow: none;
}

.mc-tl__icon {
  position: relative;
  flex: none;
  width: var(--mc-tl-icon);
  height: var(--mc-tl-icon);
}
.mc-tl__icon svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  transition: opacity 220ms ease, transform 380ms var(--mc-tl-ease);
}
.mc-tl__spinner line {
  stroke: var(--mc-tl-ray);
  stroke-width: 1.75;
  stroke-linecap: round;
  opacity: 0.2;
  animation: mc-tl-ray 800ms linear infinite;
}
.mc-tl__check {
  opacity: 0;
  transform: scale(0.6);
  fill: none;
  stroke: var(--mc-tl-done);
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.mc-tl__check path {
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
}
.mc-tl[data-done] .mc-tl__spinner {
  opacity: 0;
  transform: scale(0.6) rotate(-45deg);
}
.mc-tl[data-done] .mc-tl__check {
  opacity: 1;
  transform: none;
}
.mc-tl[data-done] .mc-tl__check path {
  animation: mc-tl-draw 340ms var(--mc-tl-ease) 100ms forwards;
}

.mc-tl__text {
  position: relative;
  display: block;
  min-width: 0;
  height: 1.35em;
  overflow: hidden;
  transition: width 360ms var(--mc-tl-ease);
}
.mc-tl__label {
  position: absolute;
  top: 0;
  left: 0;
  line-height: 1.35em;
  white-space: nowrap;
}
.mc-tl[data-still] .mc-tl__text {
  width: auto;
  transition: none;
}
.mc-tl[data-still] .mc-tl__label {
  position: static;
  display: block;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
}
.mc-tl[data-cut] .mc-tl__label {
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
}
.mc-tl[data-done] .mc-tl__label {
  color: var(--mc-tl-ink);
}
.mc-tl__label--in {
  animation: mc-tl-in 340ms var(--mc-tl-ease) both;
}
.mc-tl__label--out {
  animation: mc-tl-out 240ms var(--mc-tl-ease) both;
}

.mc-tl__shine::after {
  content: attr(data-text);
  content: attr(data-text) / "";
  position: absolute;
  inset: 0;
  white-space: nowrap;
  color: transparent;
  background: linear-gradient(
      90deg,
      transparent 35%,
      var(--mc-tl-shine) 50%,
      transparent 65%
    )
    100% 0 / 300% 100% no-repeat;
  -webkit-background-clip: text;
  background-clip: text;
  animation: mc-tl-sweep 1.8s linear infinite;
  pointer-events: none;
}

@keyframes mc-tl-ray {
  0% { opacity: 1; }
  100% { opacity: 0.2; }
}
@keyframes mc-tl-in {
  from { opacity: 0; transform: translateY(65%); filter: blur(2px); }
  to { opacity: 1; transform: none; filter: none; }
}
@keyframes mc-tl-out {
  from { opacity: 1; transform: none; filter: none; }
  to { opacity: 0; transform: translateY(-65%); filter: blur(2px); }
}
@keyframes mc-tl-draw {
  to { stroke-dashoffset: 0; }
}
@keyframes mc-tl-sweep {
  from { background-position: 100% 0; }
  to { background-position: 0% 0; }
}

@media (prefers-reduced-motion: reduce) {
  .mc-tl *,
  .mc-tl *::after {
    animation-duration: 1ms !important;
    animation-delay: 0ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 1ms !important;
  }
  .mc-tl__spinner line { opacity: 0.65; }
  .mc-tl__shine::after { display: none; }
  .mc-tl__check path { stroke-dashoffset: 0; }
}

:where(.dark, [data-theme="dark"]) .mc-tl {
  --mc-tl-ink: #EDF4FF;
  --mc-tl-text: #C2D6F2;
  --mc-tl-ray: #82B8FF;
  --mc-tl-bg: #132847;
  --mc-tl-line: #2D558A;
  --mc-tl-shine: rgba(186, 220, 255, 0.96);
  --mc-tl-done: #8BE2B6;
  box-shadow: inset 0 0 0 1px var(--mc-tl-line), 0 4px 14px -6px rgba(2, 8, 18, 0.55);
}
`;

export function ThinkingLoader({
  phases: phasesProp = DEFAULT_PHASES,
  interval: intervalProp = 2200,
  phase,
  loop = true,
  done = false,
  doneLabel = (s) => `Done in ${formatElapsed(s)}`,
  size = 'md',
  variant = 'pill',
  className,
}: ThinkingLoaderProps) {
  const given = Array.isArray(phasesProp)
    ? phasesProp.map((p) => String(p ?? ''))
    : [];
  const phases = given.length ? given : DEFAULT_PHASES.slice(0, 1);
  const interval =
    Number.isFinite(intervalProp) && intervalProp > 0
      ? Math.max(intervalProp, 200)
      : 2200;

  const [step, setStep] = useState(0);
  const [started, setStarted] = useState(() => Date.now());
  const [seconds, setSeconds] = useState<number | null>(null);

  const elapsed =
    seconds ?? Math.max(1, Math.round((Date.now() - started) / 1000));
  if (done && seconds === null) setSeconds(elapsed);
  if (!done && seconds !== null) {
    setSeconds(null);
    setStarted(Date.now());
    setStep(0);
  }

  useEffect(() => {
    if (
      done ||
      (phase !== undefined && Number.isFinite(phase)) ||
      phases.length < 2
    ) {
      return;
    }
    const id = window.setInterval(() => {
      setStep((s) => (s + 1 < phases.length ? s + 1 : loop ? 0 : s));
    }, interval);
    return () => window.clearInterval(id);
  }, [done, phase, phases.length, interval, loop]);

  const wanted =
    phase !== undefined && Number.isFinite(phase) ? Math.floor(phase) : step;
  const index = Math.min(Math.max(wanted, 0), Math.max(phases.length - 1, 0));
  const label = String(
    (done
      ? typeof doneLabel === 'function'
        ? doneLabel(elapsed)
        : doneLabel
      : phases[index]) ?? ''
  );

  const [shown, setShown] = useState({ key: 0, text: label });
  const [leaving, setLeaving] = useState<{ key: number; text: string } | null>(
    null
  );
  if (label !== shown.text) {
    setLeaving(shown);
    setShown({ key: shown.key + 1, text: label });
  }

  const root = useRef<HTMLSpanElement>(null);
  const box = useRef<HTMLSpanElement>(null);
  const current = useRef<HTMLSpanElement>(null);
  const measured = useRef(false);
  const [still] = useState(done);

  useLayoutEffect(() => {
    const el = box.current;
    const text = current.current;
    if (!el || !text || still) return;

    const measure = () => {
      const natural = Math.ceil(text.getBoundingClientRect().width) + 2;
      const room = root.current
        ? Math.max(
            0,
            root.current.clientWidth -
              (parseFloat(getComputedStyle(root.current).paddingLeft) || 0) -
              (parseFloat(getComputedStyle(root.current).paddingRight) || 0)
          )
        : Infinity;
      const cut = natural > room;
      if (!measured.current) {
        el.style.transition = 'none';
        el.style.width = `${natural}px`;
        void el.offsetWidth;
        el.style.transition = '';
        measured.current = true;
      } else {
        el.style.width = `${natural}px`;
      }
      if (root.current) root.current.toggleAttribute('data-cut', cut);
    };

    measure();
    const ro = new ResizeObserver(measure);
    if (root.current?.parentElement) {
      ro.observe(root.current.parentElement);
    }
    return () => ro.disconnect();
  }, [shown.key, still]);

  useEffect(() => {
    if (!leaving) return;
    const id = window.setTimeout(() => setLeaving(null), 260);
    return () => window.clearTimeout(id);
  }, [leaving]);

  return (
    <>
      <style data-mc-thinking-loader>{THINKING_LOADER_CSS}</style>
      <span
        ref={root}
        className={`mc-tl${className ? ` ${className}` : ''}`}
        data-size={size}
        data-variant={variant}
        data-done={done ? '' : undefined}
        data-still={still ? '' : undefined}
        role="status"
        aria-live="polite"
      >
        <span className="mc-tl__icon" aria-hidden="true">
          <svg className="mc-tl__spinner" viewBox="0 0 16 16">
            {RAYS.map((i) => (
              <line
                key={i}
                x1="8"
                y1="2"
                x2="8"
                y2="4.6"
                transform={`rotate(${i * 45} 8 8)`}
                style={{ animationDelay: `${i * 100 - 800}ms` }}
              />
            ))}
          </svg>
          <svg className="mc-tl__check" viewBox="0 0 16 16">
            <path d="M3.5 8.5L6.5 11.5L12.5 4.5" pathLength={1} />
          </svg>
        </span>

        <span ref={box} className="mc-tl__text">
          {leaving && (
            <span
              key={`out-${leaving.key}`}
              className="mc-tl__label mc-tl__label--out"
              aria-hidden="true"
            >
              {leaving.text}
            </span>
          )}
          <span
            key={`in-${shown.key}`}
            ref={current}
            data-text={shown.text}
            className={`mc-tl__label${leaving ? ' mc-tl__label--in' : ''}${
              done ? '' : ' mc-tl__shine'
            }`}
          >
            {shown.text}
          </span>
        </span>
      </span>
    </>
  );
}
