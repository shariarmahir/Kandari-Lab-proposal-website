"use client";

import * as React from "react";
import { ModelProvider } from "@/lib/store";
import { TooltipProvider } from "@/components/ui/dashboard/tooltip";
import { Header } from "@/components/dashboard/header";
import { AskPanel, KpiGrid, OpenDecisions } from "@/components/dashboard/overview";
import { OpportunityHero } from "@/components/dashboard/opportunity";
import { CostSection, FunnelSection, RevenueSection, RunwaySection } from "@/components/dashboard/charts";
import {
  MarketSection,
  ScenarioSection,
  ThreeYearSection,
  UnitEconomicsSection,
} from "@/components/dashboard/economics";
import { CapTableSection, DealTermsSection } from "@/components/dashboard/investor";
import { LeversSection } from "@/components/dashboard/levers";
import { MonthlyTableSection } from "@/components/dashboard/monthly-table";
import { Separator } from "@/components/ui/dashboard/separator";

export default function DataRoomPage() {
  return (
    <ModelProvider>
      <TooltipProvider delayDuration={200}>
        <div className="dashboard-scope min-h-screen">
          <Header />

          <main className="mx-auto w-full max-w-[1440px] space-y-8 overflow-x-clip px-3 py-5 sm:space-y-10 sm:px-6 sm:py-8 lg:space-y-14">
            <OpportunityHero />
            <KpiGrid />
            <AskPanel />
            <RevenueSection />
            <RunwaySection />
            <FunnelSection />
            <CostSection />
            <UnitEconomicsSection />
            <LeversSection />
            <ScenarioSection />
            <ThreeYearSection />
            <MarketSection />
            <CapTableSection />
            <DealTermsSection />
            <OpenDecisions />
            <MonthlyTableSection />

            <Separator />

            <footer className="pb-10 text-xs leading-relaxed text-muted-foreground">
              <p className="mb-2 font-display text-sm font-semibold text-foreground">
                Kandari-Lab · Shukh — investor dashboard
              </p>
              <p className="max-w-4xl">
                Every figure is computed in the browser from the drivers on the Assumptions tab of{" "}
                <span className="font-mono">Kandari-Lab_Financial_Model_2026.xlsx</span>. Nothing
                is a stored result. Verified against the workbook&rsquo;s own cached values under the
                Base scenario: Year-1 net revenue BDT 13,46,837, GTV BDT 82,22,857, variable cost
                BDT 5,47,507, EBITDA (BDT 9,30,670), Month-12 closing cash BDT 7,99,330.
              </p>
              <p className="mt-3 max-w-4xl">
                Prepared for Mahir Shariar Mahin, Founder &amp; CEO. Currency BDT. Base date August
                2026. Projections are not forecasts — read the Conservative column before the
                Optimistic one.
              </p>
            </footer>
          </main>
        </div>
      </TooltipProvider>
    </ModelProvider>
  );
}
