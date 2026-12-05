import { useId } from "react";
import { motion } from "framer-motion";
import { EASE } from "./Reveal";

/* ============================================================
   PAPER PLANE
   A dashed, looping flight path that draws itself when it
   scrolls into view, then the plane flies onto its end and
   keeps bobbing. `planeScale` grows the plane (anchored where
   the path ends) without changing the path; place and size
   the whole thing with `className`.
============================================================ */

const TRAIL =
  "M4 128 C 40 136, 84 118, 116 94 C 140 76, 152 56, 140 50 C 127 44, 118 66, 136 72 C 156 78, 178 60, 194 44";

const trailVariants = {
  hidden: { pathLength: 0 },
  show: { pathLength: 1, transition: { duration: 1.3, delay: 0.4, ease: "easeInOut" } },
};

const planeVariants = {
  hidden: { opacity: 0, x: -26, y: 20 },
  show: { opacity: 1, x: 0, y: 0, transition: { duration: 0.8, delay: 1.45, ease: EASE } },
};

export default function PaperPlane({ className = "", planeScale = 1 }) {
  const maskId = `cx-trail-${useId().replace(/:/g, "")}`;
  // room for a bigger plane above and to the right of the path
  const pad = Math.round((planeScale - 1) * 46);

  return (
    <motion.svg
      aria-hidden="true"
      viewBox={`0 ${-pad} ${240 + pad} ${140 + pad}`}
      fill="none"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.6 }}
      className={`pointer-events-none absolute ${className}`}
    >
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="240" height="140">
          <motion.path variants={trailVariants} d={TRAIL} stroke="#fff" strokeWidth="8" strokeLinecap="round" />
        </mask>
      </defs>
      <path
        d={TRAIL}
        stroke="#1f6bff"
        strokeWidth="2.2"
        strokeDasharray="6 7"
        strokeLinecap="round"
        mask={`url(#${maskId})`}
      />
      <motion.g variants={planeVariants}>
        <g style={{ animation: "cx-bob 5s ease-in-out infinite" }}>
          <g transform={`translate(200 45) scale(${planeScale}) translate(-200 -45)`}>
            <path d="M236 6 L186 29 L205 36 Z" fill="#4b93ff" />
            <path d="M236 6 L205 36 L214 55 Z" fill="#1557e0" />
            <path d="M205 36 L214 55 L217 41 Z" fill="#0b3fae" />
          </g>
        </g>
      </motion.g>
    </motion.svg>
  );
}
