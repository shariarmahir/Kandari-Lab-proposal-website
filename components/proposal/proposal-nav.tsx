"use client";

import * as React from "react";
import Link from "next/link";

const links = [
  { href: "#bangladesh", label: "Bangladesh" },
  { href: "#problem", label: "Crisis" },
  { href: "#solution", label: "Solution" },
  { href: "#financial", label: "Financials" },
  { href: "#timeline", label: "Roadmap" },
];

export function ProposalNav() {
  const [open, setOpen] = React.useState(false);

  return (
    <nav className="nav-glass fixed top-0 left-0 right-0 z-50 px-5 sm:px-6 py-3 sm:py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-kaccent to-kaccent2 flex items-center justify-center animate-pulse-glow">
            <span className="text-black font-bold text-sm font-bricolage">ক</span>
          </div>
          <div>
            <span className="font-bricolage font-semibold text-white text-sm tracking-tight">
              Kandari-Lab
            </span>
            <span className="text-neutral-500 text-xs ml-2 hidden sm:inline">কাণ্ডারী-ল্যাব</span>
          </div>
        </div>
        <div className="hidden lg:flex items-center gap-7">
          <Link
            href="/data-room"
            className="data-room-link flex items-center gap-2 rounded-full px-4 py-2 text-[11px] font-semibold text-kaccent uppercase tracking-[0.15em]"
          >
            <span className="data-room-dot" />
            Data Room
            <span className="data-room-arrow">↗</span>
          </Link>
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="nav-link text-[11px] text-neutral-400 hover:text-white transition-colors uppercase tracking-[0.15em]"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#invest"
            className="px-5 py-2 rounded-full text-[11px] font-semibold bg-kaccent text-black hover:shadow-[0_0_20px_rgba(0,212,170,0.3)] transition-all hover:scale-105 uppercase tracking-wider"
          >
            Invest Now
          </a>
        </div>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle navigation"
          className={`hamburger lg:hidden flex flex-col items-center justify-center gap-1.5 -mr-2 h-11 w-11${open ? " active" : ""}`}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
      <div
        className={`nav-glass -mx-5 sm:-mx-6 lg:hidden mt-3 sm:mt-4 px-5 sm:px-6 pb-4 border-t border-white/5 pt-4 max-h-[calc(100svh-4rem)] overflow-y-auto${open ? "" : " hidden"}`}
      >
        <div className="flex flex-col gap-1">
          <Link
            href="/data-room"
            onClick={() => setOpen(false)}
            className="data-room-link flex w-fit min-h-11 items-center gap-2 rounded-full px-4 text-[11px] font-semibold text-kaccent uppercase tracking-[0.15em]"
          >
            <span className="data-room-dot" />
            Data Room
            <span className="data-room-arrow">↗</span>
          </Link>
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="flex min-h-11 items-center text-sm text-neutral-400 hover:text-white transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#invest"
            onClick={() => setOpen(false)}
            className="mt-2 flex min-h-11 items-center justify-center px-5 rounded-full text-sm font-medium bg-kaccent text-black"
          >
            Invest Now
          </a>
        </div>
      </div>
    </nav>
  );
}
