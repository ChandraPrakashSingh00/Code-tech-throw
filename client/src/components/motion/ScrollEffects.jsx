import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

/* ============================================================
   SCROLL EFFECTS
   Small animation helpers that wrap existing markup without
   changing how it looks.
============================================================ */

/* ------------------------------------------------------------
   useMediaQuery — live result of a CSS media query.
------------------------------------------------------------ */
export function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);

  useEffect(() => {
    const list = window.matchMedia(query);
    const update = () => setMatches(list.matches);
    update();
    list.addEventListener("change", update);
    return () => list.removeEventListener("change", update);
  }, [query]);

  return matches;
}

/* ------------------------------------------------------------
   useDesktopMotion — true on large screens unless the visitor
   prefers reduced motion. Scroll-linked effects use it.
------------------------------------------------------------ */
export function useDesktopMotion(query = "(min-width: 1024px)") {
  const reduce = useReducedMotion();
  const wide = useMediaQuery(query);
  return wide && !reduce;
}

/* ------------------------------------------------------------
   Counter — "100%" counts 0 → 100 the first time it is seen.
   Values that do not start with a number are shown as-is.
------------------------------------------------------------ */
export function Counter({ value, duration = 1.6 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const match = String(value).match(/^(\d+)(.*)$/);
  const target = match ? Number(match[1]) : 0;
  const suffix = match ? match[2] : "";
  const numeric = Boolean(match);
  const count = useMotionValue(0);
  const text = useTransform(count, (current) => `${Math.round(current)}${suffix}`);

  useEffect(() => {
    if (!inView || !numeric) return undefined;
    const controls = animate(count, target, { duration, ease: [0.22, 1, 0.36, 1] });
    return () => controls.stop();
  }, [inView, count, target, duration, numeric]);

  if (!numeric) return <span ref={ref}>{value}</span>;

  return <motion.span ref={ref}>{text}</motion.span>;
}

/* ------------------------------------------------------------
   Fan-out (bol7 "product stack")
   const progress = useFanProgress(gridRef);
   <FanItem progress={progress} index={i} count={n} className="…">
   Cards start stacked and tilted in the middle of the row and
   fan out into their own columns as the row scrolls in.
------------------------------------------------------------ */
export function useFanProgress(ref, offset = ["start 0.95", "start 0.35"]) {
  const { scrollYProgress } = useScroll({ target: ref, offset });
  return useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.4 });
}

export function FanItem({ progress, index, count, className, children }) {
  const offset = index - (count - 1) / 2;

  const x = useTransform(progress, [0, 1], [`${-offset * 95}%`, "0%"]);
  const y = useTransform(progress, [0, 1], [70 + Math.abs(offset) * 26, 0]);
  const rotateZ = useTransform(progress, [0, 1], [offset * 7, 0]);
  const rotateY = useTransform(progress, [0, 1], [-offset * 16, 0]);
  const scale = useTransform(progress, [0, 1], [0.86, 1]);
  const opacity = useTransform(progress, [0, 0.25], [index === 0 ? 1 : 0.35, 1]);

  return (
    <motion.div
      style={{ x, y, rotateZ, rotateY, scale, opacity, zIndex: count - Math.abs(Math.round(offset)) }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
