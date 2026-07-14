import { useEffect, useRef } from "react";

/**
 * Adds `.is-visible` to any descendant carrying the `.reveal` / `.reveal-scale`
 * class once it scrolls into the viewport. Lightweight alternative to a full
 * animation library for simple fade/slide-in reveals.
 */
export function useScrollReveal(deps: unknown[] = []) {
  const rootRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const targets = root.querySelectorAll(".reveal, .reveal-scale");
    if (!targets.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );

    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return rootRef;
}
