import { useEffect, useLayoutEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import { getLenis } from "./SmoothScroll";

/* ============================================================
   INTRO OVERLAY — "Build & Launch"

   Plays once per browser session:
   1. a blueprint frame draws in on a dark navy screen
   2. the CodeCPS mark springs into a progress ring that fills
      while a build log ticks off the services and the
      percentage counts up to 100
   3. the CODECPS wordmark and tagline rise in
   4. the screen splits open — top half up, bottom half down —
      and the page underneath starts its own animations

   Any wheel / touch / key press (or "Skip intro") jumps
   straight to the split. The pre-paint script in index.html
   hides the page until this component takes over.
============================================================ */

const STORAGE_KEY = "codecps:intro";
const SKIP_PATHS = /^\/(admin|verify)/;
const BOTS = /bot|crawl|spider|slurp|lighthouse|headless/i;

const STEPS = [
  { label: "Web Development", at: 0.18 },
  { label: "Mobile Apps", at: 0.42 },
  { label: "UI/UX Design", at: 0.66 },
  { label: "Cloud & AI", at: 0.9 },
];

const WORD = ["C", "O", "D", "E", "C", "P", "S"];
const WORD_ACCENT_FROM = 4;

/* ---------- timeline (seconds) ---------- */
const T = {
  frame: 0.1,
  mark: 0.3,
  progressFrom: 0.45,
  progressFor: 2.1,
  word: 0.95,
  tagline: 1.5,
  hold: 0.35,
  split: 0.9,
};
const LEAVE_AT = T.progressFrom + T.progressFor + T.hold;

const EASE = [0.22, 1, 0.36, 1];
const SPLIT_EASE = [0.76, 0, 0.24, 1];

function shouldPlayIntro() {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  if (SKIP_PATHS.test(window.location.pathname)) return false;
  if (BOTS.test(navigator.userAgent)) return false;

  try {
    if (sessionStorage.getItem(STORAGE_KEY) === "seen") return false;
  } catch {
    // storage blocked: still play once for this page load
  }

  return true;
}

function Corner({ position, delay }) {
  return (
    <motion.span
      aria-hidden="true"
      className={`cx-intro__corner cx-intro__corner--${position}`}
      initial={{ opacity: 0, scale: 0.4 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.6, ease: EASE }}
    />
  );
}

function IntroOverlay() {
  const reduce = useReducedMotion();

  // play -> leave (halves split open) -> done (unmounted)
  const [phase, setPhase] = useState(() => (shouldPlayIntro() ? "play" : "done"));
  const [ready, setReady] = useState(false);
  const [stepsDone, setStepsDone] = useState(0);

  const progress = useMotionValue(0);
  const percent = useTransform(progress, (value) => String(Math.round(value * 100)).padStart(3, "0"));

  useMotionValueEvent(progress, "change", (value) => {
    const done = STEPS.filter((step) => value >= step.at).length;
    setStepsDone((previous) => (previous === done ? previous : done));
  });

  const active = phase !== "done" && !reduce;
  const playing = phase === "play" && !reduce;
  const leaving = phase === "leave";

  const leave = () => setPhase((current) => (current === "play" ? "leave" : current));

  // page hidden + scroll locked while the intro plays; the page is
  // revealed underneath as soon as the split starts
  useLayoutEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("cx-intro-active", playing);
    delete root.dataset.boot;
    return () => root.classList.remove("cx-intro-active");
  }, [playing]);

  useEffect(() => {
    const lenis = getLenis();
    if (!lenis) return;
    if (playing) lenis.stop();
    else lenis.start();
  }, [playing]);

  // wait for the logo so the mark never pops in blank
  useEffect(() => {
    if (!playing) return undefined;
    let done = false;
    const go = () => {
      if (!done) {
        done = true;
        setReady(true);
      }
    };
    const image = new Image();
    image.onload = go;
    image.onerror = go;
    image.src = "/logoo.jpeg";
    if (image.complete) go();
    const fallback = setTimeout(go, 600);
    return () => clearTimeout(fallback);
  }, [playing]);

  // any intent to use the page skips ahead to the split
  useEffect(() => {
    if (!playing) return undefined;
    window.scrollTo(0, 0);

    const onKey = (event) => {
      if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " ", "Escape", "Enter"].includes(event.key)) {
        leave();
      }
    };

    window.addEventListener("wheel", leave, { passive: true });
    window.addEventListener("touchmove", leave, { passive: true });
    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("wheel", leave);
      window.removeEventListener("touchmove", leave);
      window.removeEventListener("keydown", onKey);
    };
  }, [playing]);

  // the build: fill the ring, then leave
  useEffect(() => {
    if (!playing || !ready) return undefined;

    progress.set(0);
    const controls = animate(progress, 1, {
      delay: T.progressFrom,
      duration: T.progressFor,
      ease: [0.45, 0.05, 0.25, 1],
    });
    const timer = setTimeout(leave, LEAVE_AT * 1000);

    return () => {
      controls.stop();
      clearTimeout(timer);
    };
  }, [playing, ready, progress]);

  // the split takes T.split seconds, then the overlay goes away
  useEffect(() => {
    if (!leaving) return undefined;
    const timer = setTimeout(() => setPhase("done"), T.split * 1000 + 60);
    return () => clearTimeout(timer);
  }, [leaving]);

  useEffect(() => {
    if (phase !== "done") return;
    document.documentElement.classList.remove("cx-intro-active");
    try {
      sessionStorage.setItem(STORAGE_KEY, "seen");
    } catch {
      // ignore
    }
  }, [phase]);

  if (!active || typeof document === "undefined") return null;

  const complete = stepsDone === STEPS.length;

  return createPortal(
    <div className={`cx-intro${leaving ? " cx-intro--leaving" : ""}`} role="presentation">
      {/* the two halves of the screen */}
      <motion.div
        className="cx-intro__half cx-intro__half--top"
        initial={false}
        animate={{ y: leaving ? "-100%" : "0%" }}
        transition={{ duration: T.split, ease: SPLIT_EASE }}
      />
      <motion.div
        className="cx-intro__half cx-intro__half--bottom"
        initial={false}
        animate={{ y: leaving ? "100%" : "0%" }}
        transition={{ duration: T.split, ease: SPLIT_EASE }}
      />

      {/* light along the seam as it opens */}
      <motion.span
        aria-hidden="true"
        className="cx-intro__seam"
        initial={{ scaleX: 0, opacity: 0 }}
        animate={leaving ? { scaleX: [0, 1, 1], opacity: [0, 1, 0] } : { scaleX: 0, opacity: 0 }}
        transition={{ duration: 0.7, times: [0, 0.35, 1], ease: "easeOut" }}
      />

      <motion.div
        className="cx-intro__content"
        initial={false}
        animate={leaving ? { opacity: 0, scale: 0.96, filter: "blur(6px)" } : { opacity: 1, scale: 1, filter: "blur(0px)" }}
        transition={{ duration: 0.25, ease: "easeIn" }}
      >
        <span className="cx-intro__glow" aria-hidden="true" />

        <Corner position="tl" delay={T.frame} />
        <Corner position="tr" delay={T.frame + 0.06} />
        <Corner position="bl" delay={T.frame + 0.12} />
        <Corner position="br" delay={T.frame + 0.18} />

        {/* top bar */}
        <div className="cx-intro__top">
          <motion.span
            className="cx-intro__label"
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: T.frame + 0.2, duration: 0.5, ease: EASE }}
          >
            codecps://build
          </motion.span>

          <motion.button
            type="button"
            className="cx-intro__skip"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.4 }}
            onClick={leave}
          >
            Skip intro →
          </motion.button>
        </div>

        {/* centre: ring + mark, wordmark, tagline */}
        <div className="cx-intro__stack">
          <motion.div
            className="cx-intro__ring"
            animate={complete ? { scale: [1, 1.06, 1] } : { scale: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <span className="cx-intro__orbit" aria-hidden="true" />

            <svg viewBox="0 0 200 200" aria-hidden="true">
              <defs>
                <linearGradient id="cx-intro-ring" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#2f7bff" />
                  <stop offset="100%" stopColor="#7cc4ff" />
                </linearGradient>
              </defs>
              <circle cx="100" cy="100" r="94" fill="none" stroke="rgba(255,255,255,.08)" strokeWidth="3" />
              <motion.circle
                cx="100"
                cy="100"
                r="94"
                fill="none"
                stroke="url(#cx-intro-ring)"
                strokeWidth="3.5"
                strokeLinecap="round"
                style={{ pathLength: progress, filter: "drop-shadow(0 0 6px rgba(61,139,255,.8))" }}
              />
            </svg>

            <motion.div
              className="cx-intro__mark"
              initial={{ opacity: 0, scale: 0.4, rotate: -30 }}
              animate={ready ? { opacity: 1, scale: 1, rotate: 0 } : {}}
              transition={{ delay: T.mark, type: "spring", stiffness: 170, damping: 14 }}
            >
              <img src="/logoo.jpeg" alt="CodeCPS Technologies" />
              <motion.span
                className="cx-intro__mark-shine"
                aria-hidden="true"
                initial={{ x: "-140%" }}
                animate={complete ? { x: "140%" } : { x: "-140%" }}
                transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
              />
            </motion.div>
          </motion.div>

          <div className="cx-intro__word" aria-hidden="true">
            {WORD.map((letter, index) => (
              <motion.span
                key={index}
                className={index >= WORD_ACCENT_FROM ? "is-accent" : undefined}
                initial={{ y: "105%" }}
                animate={ready ? { y: "0%" } : {}}
                transition={{ delay: T.word + index * 0.05, duration: 0.6, ease: EASE }}
              >
                {letter}
              </motion.span>
            ))}
          </div>

          <motion.p
            className="cx-intro__sub"
            initial={{ opacity: 0 }}
            animate={ready ? { opacity: 1 } : {}}
            transition={{ delay: T.word + 0.4, duration: 0.6 }}
          >
            TECHNOLOGIES
          </motion.p>

          <motion.p
            className="cx-intro__tagline"
            initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
            animate={ready ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
            transition={{ delay: T.tagline, duration: 0.6, ease: EASE }}
          >
            We Build. <em>You Grow.</em>
          </motion.p>
        </div>

        {/* bottom: build log + percentage */}
        <div className="cx-intro__bottom">
          <motion.ul
            className="cx-intro__log"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: T.progressFrom, duration: 0.5, ease: EASE }}
          >
            {STEPS.map((step, index) => {
              const done = index < stepsDone;

              return (
                <li key={step.label} className={done ? "is-done" : undefined}>
                  <span className="cx-intro__tick" aria-hidden="true">
                    {done ? <span className="cx-intro__check">✓</span> : <span className="cx-intro__spinner" />}
                  </span>
                  {step.label}
                </li>
              );
            })}
          </motion.ul>

          <motion.p
            className="cx-intro__percent"
            aria-hidden="true"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: T.progressFrom, duration: 0.5, ease: EASE }}
          >
            <motion.span>{percent}</motion.span>
            <small>%</small>
          </motion.p>
        </div>
      </motion.div>
    </div>,
    document.body
  );
}

export default IntroOverlay;
