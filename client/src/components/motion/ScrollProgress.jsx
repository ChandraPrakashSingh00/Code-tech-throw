import { motion, useScroll, useSpring } from "framer-motion";

/* ============================================================
   SCROLL PROGRESS
   Thin gradient bar pinned to the top of the viewport.
============================================================ */

function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    mass: 0.3,
    restDelta: 0.0005,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="cx-progress"
      style={{ scaleX }}
    />
  );
}

export default ScrollProgress;
