"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, RotateCcw } from "lucide-react";
import { useModel } from "@/lib/store";
import { ALL_SCENARIOS } from "@/lib/model/engine";
import { Badge } from "@/components/ui/dashboard/badge";
import { Button } from "@/components/ui/dashboard/button";
import { cn } from "@/lib/utils";
import { bdtCompact } from "@/lib/model/format";

export function Header() {
  const { scenario, setScenario, model, isDirty, resetLevers } = useModel();

  return (
    <header className="sticky top-0 z-40 glass border-b border-white/5">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-2 px-3 py-2 sm:gap-3 sm:px-6 sm:py-3 lg:flex-row lg:items-center lg:justify-between">
        {/* Brand — the same mark the landing nav wears. */}
        <div className="flex items-center gap-3">
          <Link
            href="/"
            aria-label="Back to the proposal"
            className="group relative grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-clinic to-aura text-black shadow-lift transition-transform duration-300 hover:scale-105 sm:h-10 sm:w-10"
          >
            <span className="font-display text-sm font-bold group-hover:opacity-0 transition-opacity duration-200">
              ক
            </span>
            <ArrowLeft
              className="absolute h-4 w-4 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
              strokeWidth={2.4}
            />
            <span className="absolute inset-0 rounded-xl animate-pulse-ring" />
          </Link>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="font-display text-[15px] font-semibold leading-tight tracking-tight sm:text-base">
                Kandari-Lab
              </h1>
              <span className="text-muted-foreground/40">/</span>
              <span className="font-bangla text-[15px] font-semibold text-clinic">সুখ</span>
              <span className="font-display text-[15px] font-semibold">Shukh</span>
              <Badge variant="warning" className="hidden sm:inline-flex">
                rename pending
              </Badge>
            </div>
            <p className="hidden truncate text-[11px] text-muted-foreground sm:block">
              Data Room · BDT · base date Aug 2026 · Mahir Shariar Mahin, Founder &amp; CEO
            </p>
          </div>
        </div>

        {/* Scenario switch — the control everything else answers to */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative flex min-w-0 flex-1 items-center overflow-x-auto rounded-xl border border-white/8 bg-white/[0.03] p-1 backdrop-blur scrollbar-slim sm:flex-none sm:overflow-visible">
            {ALL_SCENARIOS.map((s) => {
              const active = s === scenario;
              return (
                <button
                  key={s}
                  onClick={() => setScenario(s)}
                  aria-pressed={active}
                  className={cn(
                    "relative z-10 min-h-11 shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors sm:min-h-0 sm:text-sm",
                    active ? "text-black" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId="scenario-pill"
                      className="absolute inset-0 -z-10 rounded-lg bg-gradient-to-r from-clinic to-aura shadow-[0_0_20px_rgba(0,212,170,0.3)]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  ) : null}
                  {s}
                </button>
              );
            })}
          </div>

          <div className="hidden items-center gap-2 rounded-xl border border-white/8 bg-white/[0.03] px-3 py-2 backdrop-blur md:flex">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Y1 revenue
            </span>
            <span className="tnum font-mono text-sm font-bold text-clinic">
              {bdtCompact(model.totals.netRevenue)}
            </span>
          </div>

          {isDirty ? (
            <Button variant="outline" size="sm" onClick={resetLevers} className="gap-1.5">
              <RotateCcw className="h-3.5 w-3.5" />
              Reset levers
            </Button>
          ) : null}

          {/*
            The theme toggle is gone: this route is committed to the dark
            identity of the proposal it backs, so the control had nothing
            meaningful left to switch between. The slot goes to the link
            readers actually want — back to the pitch.
          */}
          <Link
            href="/"
            className="hidden items-center gap-2 rounded-full border border-clinic/28 bg-clinic/[0.07] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-clinic transition-all duration-300 hover:border-clinic/55 hover:bg-clinic/[0.13] hover:shadow-[0_0_22px_rgba(0,212,170,0.22)] sm:inline-flex"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Proposal
          </Link>
        </div>
      </div>

      {isDirty ? (
        <div className="border-t border-flag/30 bg-flag/10 px-4 py-1.5 text-center text-[11px] font-medium text-flag sm:px-6">
          Assumptions edited — figures no longer match the {scenario} case in the workbook. Reset to
          compare like for like.
        </div>
      ) : null}
    </header>
  );
}
