import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

/* ============================================================
   SHOOTING STARS
   Thin comets that streak across a section every few seconds
   (the bol7 background effect). They pause while the intro
   plays or the tab is hidden, and are off for reduced motion.

   <ShootingStars contained />  inside a `relative` section
   <ShootingStars />            across the whole viewport
============================================================ */

const STAR_WIDTH = 380;
const NARROW_QUERY = "(max-width: 900px)";

const random = (min, max) => min + Math.random() * (max - min);

function useIsNarrow() {
  const [narrow, setNarrow] = useState(
    () => typeof window !== "undefined" && window.matchMedia(NARROW_QUERY).matches
  );

  useEffect(() => {
    const query = window.matchMedia(NARROW_QUERY);
    const update = () => setNarrow(query.matches);

    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return narrow;
}

// Stars only fly while the tab is visible and the intro is gone.
function useStarsActive() {
  const [active, setActive] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const update = () =>
      setActive(
        !document.hidden &&
          !root.classList.contains("cx-intro-active") &&
          root.dataset.boot !== "intro"
      );

    update();

    const observer = new MutationObserver(update);
    observer.observe(root, {
      attributes: true,
      attributeFilter: ["class", "data-boot"],
    });
    document.addEventListener("visibilitychange", update);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  return active;
}

function ShootingStar({ index, narrow }) {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;

    let timer = 0;
    let animation = null;
    let alive = true;

    const launch = () => {
      if (!alive) return;

      // the host box: the viewport for the fixed layer, the
      // section itself when the stars are contained
      const host = element.parentElement;
      const width = host?.clientWidth || window.innerWidth;
      const height = host?.clientHeight || window.innerHeight;
      const fromLeft = Math.random() < 0.55;
      const angle = fromLeft ? random(11, 26) : random(154, 169);
      const startX = (fromLeft ? random(-0.1, 0.26) : random(0.72, 1.06)) * width - STAR_WIDTH;
      const startY = random(0.04, 0.78) * height;
      const length = random(narrow ? 150 : 200, narrow ? 260 : 380) / STAR_WIDTH;
      const travel = random(width * 0.55, width * 0.95);
      const peak = random(0.55, 0.85);
      const duration = random(1800, 3200);
      const base = `translate(${startX.toFixed(1)}px, ${startY.toFixed(1)}px) rotate(${angle.toFixed(1)}deg)`;

      animation?.cancel();
      animation = element.animate(
        [
          { opacity: 0, transform: `${base} translateX(0px) scaleX(${(length * 0.45).toFixed(3)})` },
          { opacity: peak, offset: 0.14 },
          { opacity: peak, offset: 0.72 },
          { opacity: 0, transform: `${base} translateX(${travel.toFixed(1)}px) scaleX(${length.toFixed(3)})` },
        ],
        { duration, easing: "cubic-bezier(.25,.55,.3,1)" }
      );
      animation.finished.catch(() => {});

      timer = window.setTimeout(launch, duration + random(1500, 4500));
    };

    timer = window.setTimeout(launch, index * random(700, 1500) + random(0, 900));

    return () => {
      alive = false;
      clearTimeout(timer);
      animation?.cancel();
    };
  }, [index, narrow]);

  return <span ref={ref} className="cx-star" />;
}

// `contained` keeps the stars inside the nearest positioned
// parent (e.g. a page hero) instead of the whole viewport.
export default function ShootingStars({ count, zIndex = 0, contained = false }) {
  const reduce = useReducedMotion();
  const narrow = useIsNarrow();
  const active = useStarsActive();

  if (reduce || !active) return null;

  const total = count ?? (narrow ? 3 : 4);

  return (
    <div
      aria-hidden="true"
      style={{
        position: contained ? "absolute" : "fixed",
        inset: 0,
        overflow: "hidden",
        pointerEvents: "none",
        zIndex,
      }}
    >
      {Array.from({ length: total }, (_, index) => (
        <ShootingStar key={index} index={index} narrow={narrow} />
      ))}
    </div>
  );
}
