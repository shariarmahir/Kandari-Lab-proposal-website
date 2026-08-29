"use client";

import * as React from "react";
import { useModel } from "@/lib/store";
import type { MonthRow } from "@/lib/model/engine";
import { Card, CardContent } from "@/components/ui/dashboard/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/dashboard/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/dashboard/table";
import { Reveal, SectionHeading } from "./primitives";
import { bdt, count, pct } from "@/lib/model/format";
import { cn } from "@/lib/utils";

type Row = {
  label: string;
  get: (m: MonthRow) => number;
  format?: (n: number) => string;
  total?: "sum" | "last" | "none";
  emphasis?: boolean;
  indent?: boolean;
  negative?: boolean;
};

const FUNNEL_ROWS: Row[] = [
  { label: "New registered users", get: (m) => m.newRegistrations, format: count, total: "sum" },
  { label: "Cumulative registered", get: (m) => m.cumulativeRegistered, format: count, total: "last" },
  { label: "Monthly active users", get: (m) => m.mau, format: count, total: "last", emphasis: true },
  { label: "Paying subscribers", get: (m) => m.payingSubscribers, format: count, total: "last" },
  { label: "Active Collab Centres", get: (m) => m.collabCentres, format: count, total: "last" },
  { label: "Sentinel units sold", get: (m) => m.auraUnits, format: count, total: "sum" },
  { label: "Active Sentinel care plans", get: (m) => m.auraCarePlans, format: (n) => count(n, 1), total: "last" },
  { label: "Doctor consultations", get: (m) => m.consultations, format: count, total: "sum", indent: true },
  { label: "Lab bookings", get: (m) => m.labBookings, format: count, total: "sum", indent: true },
  { label: "E-shop orders", get: (m) => m.shopOrders, format: count, total: "sum", indent: true },
  { label: "Ambulance bookings", get: (m) => m.ambulanceBookings, format: (n) => count(n, 1), total: "sum", indent: true },
  { label: "Collab Centre routed patients", get: (m) => m.routedPatients, format: count, total: "sum", indent: true },
];

const REVENUE_ROWS: Row[] = [
  { label: "Subscription", get: (m) => m.revSubscription, total: "sum" },
  { label: "Doctor consultation commission", get: (m) => m.revConsult, total: "sum" },
  { label: "Lab test commission", get: (m) => m.revLab, total: "sum" },
  { label: "E-shop commission", get: (m) => m.revShop, total: "sum" },
  { label: "Ambulance commission", get: (m) => m.revAmbulance, total: "sum" },
  { label: "Collab Centre commission", get: (m) => m.revCollab, total: "sum" },
  { label: "Sentinel hardware", get: (m) => m.revAuraHardware, total: "sum" },
  { label: "Sentinel care plans", get: (m) => m.revAuraCare, total: "sum" },
  { label: "TOTAL NET REVENUE", get: (m) => m.netRevenue, total: "sum", emphasis: true },
  { label: "Gross transaction value", get: (m) => m.gtv, total: "sum" },
];

const PL_ROWS: Row[] = [
  { label: "Net revenue", get: (m) => m.netRevenue, total: "sum" },
  { label: "Less: cost of goods sold", get: (m) => -m.variableCost, total: "sum", negative: true },
  { label: "GROSS PROFIT", get: (m) => m.grossProfit, total: "sum", emphasis: true },
  { label: "Gross margin %", get: (m) => m.grossMargin, format: (n) => (n ? pct(n) : "–"), total: "none" },
  { label: "Less: fixed operating expenses", get: (m) => -m.fixedOpex, total: "sum", negative: true },
  { label: "EBITDA", get: (m) => m.ebitda, total: "sum", emphasis: true },
];

const CASH_ROWS: Row[] = [
  { label: "Opening cash", get: (m) => m.openingCash, total: "none" },
  { label: "Investor tranche in", get: (m) => m.trancheIn, total: "sum" },
  { label: "Cash from operations", get: (m) => m.netRevenue, total: "sum" },
  { label: "Cash out (incl. capex)", get: (m) => -m.totalCashCost, total: "sum", negative: true },
  { label: "Net cash movement", get: (m) => m.netCashMovement, total: "sum" },
  { label: "CLOSING CASH", get: (m) => m.closingCash, total: "last", emphasis: true },
];

export function MonthlyTableSection() {
  const { model } = useModel();

  return (
    <section aria-labelledby="monthly">
      <SectionHeading
        eyebrow="Audit trail"
        title="Month by month, the way the workbook lays it out"
        note="Same rows, same order, same figures. If a number on this page is questioned, this is where it gets checked."
        source="Revenue_Build, PL_Year1, Cashflow_Runway"
      />

      <Reveal>
        <Tabs defaultValue="pl">
          <TabsList className="flex-wrap">
            <TabsTrigger value="pl">P&amp;L</TabsTrigger>
            <TabsTrigger value="revenue">Revenue build</TabsTrigger>
            <TabsTrigger value="cash">Cash flow</TabsTrigger>
            <TabsTrigger value="funnel">User funnel</TabsTrigger>
          </TabsList>
          <TabsContent value="pl">
            <GridTable rows={PL_ROWS} months={model.months} money />
          </TabsContent>
          <TabsContent value="revenue">
            <GridTable rows={REVENUE_ROWS} months={model.months} money />
          </TabsContent>
          <TabsContent value="cash">
            <GridTable rows={CASH_ROWS} months={model.months} money />
          </TabsContent>
          <TabsContent value="funnel">
            <GridTable rows={FUNNEL_ROWS} months={model.months} />
          </TabsContent>
        </Tabs>
      </Reveal>
    </section>
  );
}

function GridTable({ rows, months, money }: { rows: Row[]; months: MonthRow[]; money?: boolean }) {
  const fmt = (r: Row, n: number) => {
    if (r.format) return r.format(n);
    if (n === 0) return "–";
    return money ? bdt(n) : count(n);
  };

  const totalFor = (r: Row) => {
    if (r.total === "none") return "";
    if (r.total === "last") return fmt(r, r.get(months[11]));
    return fmt(r, months.reduce((a, m) => a + r.get(m), 0));
  };

  return (
    <Card>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="sticky left-0 z-10 min-w-[210px] bg-card pl-5">Line</TableHead>
              {months.map((m) => (
                <TableHead key={m.label} className="text-right">
                  {m.label}
                </TableHead>
              ))}
              <TableHead className="pr-5 text-right text-foreground">Year 1</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((r) => (
              <TableRow key={r.label}>
                <TableCell
                  className={cn(
                    "sticky left-0 z-10 whitespace-normal bg-card pl-5 text-sm",
                    r.emphasis && "font-semibold",
                    r.indent && "pl-9 text-muted-foreground",
                  )}
                >
                  {r.label}
                </TableCell>
                {months.map((m) => {
                  const v = r.get(m);
                  return (
                    <TableCell
                      key={m.label}
                      className={cn(
                        "tnum text-right font-mono text-[13px]",
                        r.emphasis && "font-bold",
                        v === 0 && "text-muted-foreground/40",
                        v < 0 && "text-burn",
                        v > 0 && r.emphasis && !r.negative && "text-foreground",
                      )}
                    >
                      {fmt(r, v)}
                    </TableCell>
                  );
                })}
                <TableCell
                  className={cn(
                    "tnum bg-secondary/50 pr-5 text-right font-mono text-[13px] font-bold",
                    r.total === "none" && "text-muted-foreground/40",
                  )}
                >
                  {totalFor(r)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
