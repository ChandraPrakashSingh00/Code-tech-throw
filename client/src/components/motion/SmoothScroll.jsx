import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Lenis from "lenis";

/* ============================================================
   SMOOTH SCROLL (Lenis)

   Inertia-style wheel scrolling, the same feel bol7.com uses.
   Touch devices keep native scrolling (Lenis default), and
   users who prefer reduced motion get plain browser scrolling.

   Other components reach the instance through getLenis() to
   pause it (mobile menu, intro) or to scroll programmatically.
============================================================ */

let lenis = null;

export function getLenis() {
  return lenis;
}

export function scrollToTop({ immediate = false } = {}) {
  if (lenis) {
    lenis.scrollTo(0, { immediate, force: true });
  } else {
    window.scrollTo({ top: 0, behavior: immediate ? "auto" : "smooth" });
  }
}

function SmoothScroll() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    lenis = new Lenis({
      autoRaf: true,
      lerp: 0.1,
      wheelMultiplier: 1,
      allowNestedScroll: true,
      stopInertiaOnNavigate: true,
      // in-page links (#services) glide too; offset clears the fixed navbar
      anchors: { offset: -72 },
    });

    return () => {
      lenis.destroy();
      lenis = null;
    };
  }, []);

  // A route change must land at the top even if Lenis is
  // still gliding from the previous page.
  useEffect(() => {
    if (lenis) {
      lenis.scrollTo(0, { immediate: true, force: true });
    }
  }, [pathname]);

  return null;
}

export default SmoothScroll;
