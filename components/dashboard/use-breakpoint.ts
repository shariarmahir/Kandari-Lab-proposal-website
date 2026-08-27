"use client";

import * as React from "react";

/**
 * Matches a media query, SSR-safe.
 *
 * Returns `false` during server render and the first client paint, then
 * settles to the real value. Charts and tables therefore mount with the
 * desktop layout and narrow down, which avoids a hydration mismatch.
 */
export function useMediaQuery(query: string) {
  const subscribe = React.useCallback(
    (onChange: () => void) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    },
    [query],
  );

  return React.useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false, // server snapshot
  );
}

/** Tailwind's `sm` breakpoint. True below 640px. */
export function useIsMobile() {
  return useMediaQuery("(max-width: 639px)");
}

/** True below Tailwind's `lg` (1024px) — phones and portrait tablets. */
export function useIsCompact() {
  return useMediaQuery("(max-width: 1023px)");
}

/** Honours the OS "reduce motion" setting. */
export function usePrefersReducedMotion() {
  return useMediaQuery("(prefers-reduced-motion: reduce)");
}
