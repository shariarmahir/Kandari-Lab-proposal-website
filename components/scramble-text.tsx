"use client";

import { useEffect, useRef, useState } from "react";

const POOL = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&/";

interface ScrambleTextProps {
  children: string;
  className?: string;
}

export function ScrambleText({ children, className }: ScrambleTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(children);
  const done = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) {
      setDisplay(children);
      return;
    }

    const run = () => {
      if (done.current) return;
      done.current = true;
      const chars = [...children];
      let f = 0;
      const id = setInterval(() => {
        f++;
        const lead = (f - 4) * 1.15;
        setDisplay(
          chars
            .map((c, i) => {
              if (c === " ") return " ";
              return i < lead ? c : POOL[Math.floor(Math.random() * POOL.length)];
            })
            .join(""),
        );
        if (f > chars.length / 1.15 + 6) {
          clearInterval(id);
          setDisplay(children);
        }
      }, 32);
    };

    if (!("IntersectionObserver" in window)) {
      run();
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            run();
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [children]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
