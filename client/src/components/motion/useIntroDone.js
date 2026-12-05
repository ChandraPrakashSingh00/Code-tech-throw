import { useEffect, useState } from "react";

/* ============================================================
   useIntroDone
   false while the intro overlay covers the page, true after.
   Lets first-screen animations wait for the intro instead of
   finishing unseen underneath it.
============================================================ */

function introRunning() {
  const root = document.documentElement;
  return root.classList.contains("cx-intro-active") || root.dataset.boot === "intro";
}

export default function useIntroDone() {
  const [done, setDone] = useState(() => typeof document === "undefined" || !introRunning());

  useEffect(() => {
    const update = () => setDone(!introRunning());

    update();

    const observer = new MutationObserver(update);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-boot"],
    });

    return () => observer.disconnect();
  }, []);

  return done;
}
