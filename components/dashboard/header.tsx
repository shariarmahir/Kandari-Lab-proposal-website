"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Activity, Moon, RotateCcw, Sun } from "lucide-react";
import { useModel } from "@/lib/store";
import { ALL_SCENARIOS } from "@/lib/model/engine";
import { Badge } from "@/components/ui/dashboard/badge";
import { Button } from "@/components/ui/dashboard/button";
import { cn } from "@/lib/utils";
import { bdtCompact } from "@/lib/model/format";

export function Header() {
  const { scenario, setScenario, model, dark, setDark, isDirty, resetLevers } = useModel();

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 glass">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-2 px-3 py-2 sm:gap-3 sm:px-6 sm:py-3 lg:flex-row lg:items-center lg:justify-between">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <span className="relative grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-clinic to-aura text-white shadow-lift sm:h-10 sm:w-10">
            <Activity className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2.4} />
            <span className="absolute inset-0 rounded-xl animate-pulse-ring" />
          </span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="font-display text-[15px] font-bold leading-tight tracking-tight sm:text-base">
                Kandari-Lab
              </h1>
              <span className="text-muted-foreground/50">/</span>
              <span className="font-bangla text-[15px] font-semibold text-clinic">সুখ</span>
              <span className="font-display text-[15px] font-semibold">Shukh</span>
              <Badge variant="warning" className="hidden sm:inline-flex">
                rename pending
              </Badge>
            </div>
            <p className="hidden truncate text-[11px] text-muted-foreground sm:block">
              Investor dashboard · BDT · base date Aug 2026 · Mahir Shariar Mahin, Founder &amp; CEO
            </p>
          </div>
        </div>

        {/* Scenario switch — the control everything else answers to */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative flex min-w-0 flex-1 items-center overflow-x-auto rounded-xl border border-border bg-card p-1 shadow-card scrollbar-slim sm:flex-none sm:overflow-visible">
            {ALL_SCENARIOS.map((s) => {
              const active = s === scenario;
              return (
                <button
                  key={s}
                  onClick={() => setScenario(s)}
                  aria-pressed={active}
                  className={cn(
                    "relative z-10 min-h-11 shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors sm:min-h-0 sm:text-sm",
                    active ? "text-white" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId="scenario-pill"
                      className="absolute inset-0 -z-10 rounded-lg bg-gradient-to-r from-clinic to-aura shadow"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  ) : null}
                  {s}
                </button>
              );
            })}
          </div>

          <div className="hidden items-center gap-2 rounded-xl border border-border bg-card px-3 py-2 shadow-card md:flex">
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

          <Button
            variant="outline"
            size="icon"
            onClick={() => setDark(!dark)}
            aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      {isDirty ? (
        <div className="border-t border-flag/30 bg-flag/10 px-4 py-1.5 text-center text-[11px] font-medium text-[#9A5B00] sm:px-6">
          Assumptions edited — figures no longer match the {scenario} case in the workbook. Reset to
          compare like for like.
        </div>
      ) : null}
    </header>
  );
}
