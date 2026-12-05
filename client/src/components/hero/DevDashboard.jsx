/* eslint-disable react/prop-types -- small private helpers, props are documented inline */
import { useEffect, useState } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import {
  ChevronRight,
  CircleCheck,
  Files,
  GitBranch,
  Rocket,
  Search,
  Settings,
  TrendingUp,
} from "lucide-react";
import useIntroDone from "../motion/useIntroDone";
import "./dev-dashboard.css";

/* ============================================================
   DEV DASHBOARD (hero, right side)
   A dark code editor on a tilted blue plate. Once the intro is
   done the code types itself out, the terminal runs a deploy
   and a "Deployed successfully" toast pops in. White cards
   around the window show a performance score and a traffic
   chart.

   Everything is sized in em and the scene's font-size follows
   its own width (container query units, see dev-dashboard.css),
   so the whole picture scales as one piece.
   Purely decorative, so it is hidden from screen readers.
============================================================ */

const EASE = [0.22, 1, 0.36, 1];

/* ---------- syntax colours ---------- */
const INK = {
  kw: "#c3a6ff",
  fn: "#6cc4ff",
  str: "#a6e3a1",
  num: "#ffb86b",
  id: "#dbe4f3",
  p: "#7f8ea8",
  com: "#5d6c88",
};

/* ---------- the code that gets typed: [text, colour] per token ---------- */
const CODE = [
  [["import", "kw"], [" { ", "p"], ["build", "fn"], [", ", "p"], ["ship", "fn"], [" } ", "p"], ["from", "kw"], [" ", "p"], ['"@codecps"', "str"], [";", "p"]],
  [],
  [["const", "kw"], [" app ", "id"], ["= ", "p"], ["await", "kw"], [" ", "p"], ["build", "fn"], ["({", "p"]],
  [["  stack", "id"], [": [", "p"], ['"React"', "str"], [", ", "p"], ['"Node.js"', "str"], [", ", "p"], ['"AI"', "str"], ["],", "p"]],
  [["  design", "id"], [": ", "p"], ['"pixel-perfect"', "str"], [",", "p"]],
  [["  performance", "id"], [": ", "p"], ["100", "num"], [",", "p"]],
  [["});", "p"]],
  [],
  [["await", "kw"], [" ", "p"], ["ship", "fn"], ["(", "p"], ["app", "id"], [", { ", "p"], ["scale", "id"], [": ", "p"], ['"global"', "str"], [" });", "p"]],
  [["// live in production", "com"]],
];

const LINE_LENGTHS = CODE.map((line) => line.reduce((sum, [text]) => sum + text.length, 0));
// each line break costs one keystroke, so the caret pauses briefly at line ends
const LINE_STARTS = LINE_LENGTHS.map((_, i) =>
  LINE_LENGTHS.slice(0, i).reduce((sum, length) => sum + length + 1, 0),
);
const TOTAL = LINE_STARTS[CODE.length - 1] + LINE_LENGTHS[CODE.length - 1];

/* ---------- terminal output, `at` = ms after the code is typed ---------- */
const TERMINAL = [
  { at: 350, parts: [["$ ", "#5d6c88"], ["npm run deploy", "#dbe4f3"]] },
  { at: 1050, parts: [["✓ ", "#4ade80"], ["Build completed ", "#aab6cc"], ["in 1.8s", "#5d6c88"]] },
  { at: 1650, parts: [["✓ ", "#4ade80"], ["128 tests passed", "#aab6cc"]] },
  { at: 2250, parts: [["▲ ", "#6cc4ff"], ["Deployed to production", "#dbe4f3"]] },
];
const TOAST_AT = 2550;
const LAST_STEP = TERMINAL.length + 1;

const TYPE_DELAY = 700; // let the window land first
const TYPE_TICK = 30;
const TYPE_STEP = 3; // ~3.3s for the whole file

/* ---------- typing + deploy timeline ---------- */
// `typed` = keystrokes shown so far, `step` = terminal lines shown (+1 for the toast)
function useDeployScript(play, instant) {
  const [typed, setTyped] = useState(0);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!play || instant) return undefined;

    const timers = [];
    let ticker;

    timers.push(
      setTimeout(() => {
        let count = 0;
        ticker = setInterval(() => {
          count = Math.min(TOTAL, count + TYPE_STEP);
          setTyped(count);

          if (count === TOTAL) {
            clearInterval(ticker);
            [...TERMINAL.map((line) => line.at), TOAST_AT].forEach((at, index) => {
              timers.push(setTimeout(() => setStep(index + 1), at));
            });
          }
        }, TYPE_TICK);
      }, TYPE_DELAY),
    );

    return () => {
      timers.forEach(clearTimeout);
      clearInterval(ticker);
    };
  }, [play, instant]);

  return instant ? { typed: TOTAL, step: LAST_STEP } : { typed, step };
}

// which line / column the caret is on after `typed` keystrokes
function caretAt(typed) {
  let line = 0;
  while (line < CODE.length - 1 && typed > LINE_STARTS[line] + LINE_LENGTHS[line]) line += 1;
  return { line, col: Math.max(0, Math.min(typed - LINE_STARTS[line], LINE_LENGTHS[line])) };
}

/* ---------- editor lines ---------- */
function CodeLine({ tokens, number, visible, active }) {
  let left = visible;

  return (
    <div className={`cxd-line${active ? " is-active" : ""}`}>
      <span className="cxd-ln">{number}</span>
      <span className="cxd-code">
        {tokens.map(([text, kind], index) => {
          if (left <= 0) return null;
          const part = text.slice(0, left);
          left -= text.length;
          return (
            <span key={index} style={{ color: INK[kind] }}>
              {part}
            </span>
          );
        })}
        {active && <span className="cxd-caret" />}
      </span>
    </div>
  );
}

/* ---------- performance score ring ---------- */
function ScoreRing({ play, instant }) {
  const value = useMotionValue(instant ? 98 : 0);
  const shown = useTransform(value, (v) => Math.round(v));
  const progress = useTransform(value, (v) => v / 100);

  useEffect(() => {
    if (!play || instant) return undefined;
    const controls = animate(value, 98, { delay: 1.4, duration: 1.6, ease: EASE });
    return () => controls.stop();
  }, [play, instant, value]);

  return (
    <span className="cxd-ring">
      <svg viewBox="0 0 44 44">
        <circle cx="22" cy="22" r="18" className="cxd-ring-track" />
        <motion.circle cx="22" cy="22" r="18" className="cxd-ring-bar" style={{ pathLength: progress }} />
      </svg>
      <motion.span className="cxd-ring-value">{shown}</motion.span>
    </span>
  );
}

/* ---------- traffic sparkline ---------- */
const SPARK = "M0 34 C8 33 12 30 20 31 S32 24 40 26 S54 30 62 21 S76 16 84 18 S98 8 106 9 S116 4 120 3";

function Sparkline({ play, instant }) {
  return (
    <svg className="cxd-spark" viewBox="0 0 120 40" preserveAspectRatio="none">
      <defs>
        <linearGradient id="cxd-spark-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1662f0" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#1662f0" stopOpacity="0" />
        </linearGradient>
      </defs>
      <motion.path
        d={`${SPARK} L120 40 L0 40 Z`}
        fill="url(#cxd-spark-fill)"
        initial={instant ? false : { opacity: 0 }}
        animate={play ? { opacity: 1 } : undefined}
        transition={{ delay: 2.1, duration: 0.8 }}
      />
      <motion.path
        d={SPARK}
        fill="none"
        stroke="#1662f0"
        strokeWidth="2.2"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        initial={instant ? false : { pathLength: 0 }}
        animate={play ? { pathLength: 1 } : undefined}
        transition={{ delay: 1.5, duration: 1.2, ease: EASE }}
      />
    </svg>
  );
}

/* ---------- floating white card ---------- */
function FloatCard({ className, play, instant, show = true, delay = 0, bob = 7, children }) {
  return (
    <motion.div
      className={`cxd-card ${className}`}
      initial={instant ? false : { opacity: 0, y: "1.8em", scale: 0.9 }}
      animate={play && show ? { opacity: 1, y: "0em", scale: 1 } : undefined}
      transition={{ delay, type: "spring", stiffness: 120, damping: 15 }}
    >
      <div className="cxd-card-inner" style={{ animationDuration: `${bob}s` }}>
        {children}
      </div>
    </motion.div>
  );
}

function DevDashboard() {
  const play = useIntroDone();
  const instant = useReducedMotion() ?? false;
  const { typed, step } = useDeployScript(play, instant);
  const caret = caretAt(typed);
  const typingDone = typed >= TOTAL;
  const deploying = step >= 1 && step < TERMINAL.length;
  const deployed = step >= TERMINAL.length;

  return (
    <div className="cxd" aria-hidden="true">
      <div className="cxd-scene">
        <span className="cxd-glow" />

        {/* tilted blue plate behind the window */}
        <motion.span
          className="cxd-plate"
          initial={instant ? false : { opacity: 0, rotate: 0, scale: 0.94 }}
          animate={play ? { opacity: 1, rotate: -4, scale: 1 } : undefined}
          transition={{ delay: 0.3, duration: 1, ease: EASE }}
        />

        {/* =====================================================
            EDITOR WINDOW
        ===================================================== */}
        <motion.div
          className="cxd-window"
          initial={instant ? false : { opacity: 0, y: "2.4em" }}
          animate={play ? { opacity: 1, y: "0em" } : undefined}
          transition={{ delay: 0.1, duration: 0.9, ease: EASE }}
        >
          {/* title bar */}
          <div className="cxd-titlebar">
            <span className="cxd-lights">
              <i />
              <i />
              <i />
            </span>
            <span className="cxd-tabs">
              <span className="cxd-tab is-active">
                <b style={{ color: "#3d8bff" }}>TS</b>
                deploy.ts
              </span>
              <span className="cxd-tab">
                <b style={{ color: "#6cc4ff" }}>TSX</b>
                app.tsx
              </span>
              <span className="cxd-tab cxd-wide">
                <b style={{ color: "#ffb86b" }}>{"{}"}</b>
                config.json
              </span>
            </span>
          </div>

          <div className="cxd-body">
            {/* activity bar */}
            <span className="cxd-activity">
              <Files size="1.45em" strokeWidth={1.7} className="is-active" />
              <Search size="1.45em" strokeWidth={1.7} />
              <GitBranch size="1.45em" strokeWidth={1.7} />
              <Rocket size="1.45em" strokeWidth={1.7} />
              <Settings size="1.45em" strokeWidth={1.7} className="cxd-push" />
            </span>

            <div className="cxd-main">
              {/* breadcrumbs */}
              <div className="cxd-crumbs">
                src
                <ChevronRight size="1.1em" />
                cloud
                <ChevronRight size="1.1em" />
                <span>deploy.ts</span>
              </div>

              {/* code */}
              <div className="cxd-editor">
                {CODE.map((tokens, index) => (
                  <CodeLine
                    key={index}
                    tokens={tokens}
                    number={index + 1}
                    visible={typed - LINE_STARTS[index]}
                    active={caret.line === index}
                  />
                ))}
              </div>

              {/* terminal */}
              <div className="cxd-term">
                <div className="cxd-term-head">
                  <span className="is-active">Terminal</span>
                  <span>Output</span>
                  <span className="cxd-wide">Problems</span>
                  {step >= 1 && (
                    <span className={`cxd-term-state${deployed ? " is-done" : ""}`}>
                      <i />
                      {deployed ? "done" : "running"}
                    </span>
                  )}
                </div>
                {TERMINAL.map((line, index) => (
                  <div key={index} className={`cxd-term-line${step > index ? " is-on" : ""}`}>
                    {line.parts.map(([text, color]) => (
                      <span key={text} style={{ color }}>
                        {text}
                      </span>
                    ))}
                    {deploying && step === index + 1 && <span className="cxd-caret cxd-caret--term" />}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* status bar */}
          <div className="cxd-status">
            <span>
              <GitBranch size="1.15em" />
              main
            </span>
            <span className="cxd-wide">
              <CircleCheck size="1.15em" />0 errors
            </span>
            <span className="cxd-push">
              Ln {caret.line + 1}, Col {caret.col + 1}
            </span>
            <span className="cxd-wide">UTF-8</span>
            <span>{typingDone ? "TypeScript" : "Typing…"}</span>
          </div>
        </motion.div>

        {/* =====================================================
            FLOATING CARDS
        ===================================================== */}

        {/* performance score, top right */}
        <FloatCard className="cxd-card--score" play={play} instant={instant} delay={1.1} bob={7.5}>
          <ScoreRing play={play} instant={instant} />
          <span>
            <span className="cxd-card-label">Performance</span>
            <span className="cxd-card-title">Core Web Vitals</span>
            <span className="cxd-chip">
              <i />
              All passing
            </span>
          </span>
        </FloatCard>

        {/* traffic, bottom left */}
        <FloatCard className="cxd-card--traffic" play={play} instant={instant} delay={1.25} bob={8.5}>
          <span className="cxd-traffic-copy">
            <span className="cxd-card-label">Monthly visitors</span>
            <span className="cxd-card-value">
              48.2k
              <span className="cxd-chip cxd-chip--up">
                <TrendingUp size="1.1em" strokeWidth={2.4} />
                32%
              </span>
            </span>
          </span>
          <Sparkline play={play} instant={instant} />
        </FloatCard>

        {/* deploy toast, appears when the terminal finishes */}
        <FloatCard className="cxd-card--toast" play={play} instant={instant} show={step >= LAST_STEP} bob={6.5}>
          <span className="cxd-toast-icon">
            <CircleCheck size="1.6em" strokeWidth={2.2} />
          </span>
          <span>
            <span className="cxd-card-title">Deployed successfully</span>
            <span className="cxd-card-label">production · just now</span>
          </span>
        </FloatCard>
      </div>
    </div>
  );
}

export default DevDashboard;
