"use client";

import * as React from "react";

/**
 * Adds `.visible` to every `.reveal*` element once it scrolls into view.
 *
 * The source file ran a single IntersectionObserver over the whole document.
 * Keeping that shape (rather than a wrapper component per element) preserves
 * the exact markup, including the inline `transition-delay` stagger.
 */
export function useScrollReveal() {
  React.useEffect(() => {
    const els = document.querySelectorAll(
      ".reveal, .reveal-left, .reveal-right, .reveal-scale",
    );
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) en.target.classList.add("visible");
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

/** Counts up to `target` the first time the element is scrolled into view. */
export function Counter({
  target,
  suffix = "",
  decimal = 0,
  className,
}: {
  target: number;
  suffix?: string;
  decimal?: number;
  className?: string;
}) {
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    let counted = false;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting || counted) return;
          counted = true;
          const dur = 2000;
          const st = performance.now();
          const step = (now: number) => {
            const p = Math.min((now - st) / dur, 1);
            const ea = 1 - Math.pow(1 - p, 4);
            const c = target * ea;
            el.textContent =
              decimal > 0
                ? c.toFixed(decimal) + suffix
                : Math.floor(c).toLocaleString() + suffix;
            if (p < 1) raf = requestAnimationFrame(step);
          };
          raf = requestAnimationFrame(step);
        });
      },
      { threshold: 0.5 },
    );
    obs.observe(el);
    return () => {
      obs.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [target, suffix, decimal]);

  return (
    <div ref={ref} className={className}>
      0
    </div>
  );
}
