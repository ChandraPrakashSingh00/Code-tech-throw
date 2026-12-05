import { useId } from "react";
import { motion } from "framer-motion";
import { EASE } from "./Reveal";

/* ============================================================
   SWOOSH
   Hand-drawn brush stroke under a heading line. It wipes in
   left to right with the parent's `hidden` / `show` reveal
   (a clipped element can't watch its own visibility), so put
   it inside an element that uses revealProps. Position it
   with `className` (absolute, relative to the text line).
============================================================ */

const swooshVariants = {
  hidden: { clipPath: "inset(0 100% 0 0)" },
  show: { clipPath: "inset(0 0% 0 0)", transition: { duration: 0.9, delay: 0.55, ease: EASE } },
};

export default function Swoosh({ className = "" }) {
  const id = `cx-swoosh-${useId().replace(/:/g, "")}`;

  return (
    <motion.span
      aria-hidden="true"
      variants={swooshVariants}
      className={`pointer-events-none absolute block ${className}`}
    >
      <svg viewBox="0 0 400 26" preserveAspectRatio="none" className="block h-full w-full">
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#1662f0" />
            <stop offset="70%" stopColor="#3d86ff" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#8db8ff" stopOpacity="0.35" />
          </linearGradient>
        </defs>
        <path
          d="M3 21 C 96 9, 246 2, 398 6 C 250 7, 112 14, 7 25 C 3 25.6, 1 22, 3 21 Z"
          fill={`url(#${id})`}
        />
      </svg>
    </motion.span>
  );
}
