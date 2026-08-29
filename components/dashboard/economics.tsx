"use client";

import * as React from "react";
import {
  Bar,
  CartesianGrid,
  Cell,
  ComposedChart,
  Legend,
  Line,
  ResponsiveContainer,
  Tooltip as RTooltip,
  XAxis,
  YAxis,
} from "recharts";
import { CheckCircle2, TriangleAlert } from "lucide-react";
import { useModel } from "@/lib/store";
import { ALL_SCENARIOS } from "@/lib/model/engine";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/dashboard/card";
import { Badge } from "@/components/ui/dashboard/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/dashboard/table";
import { ChartTooltip, FigureRow, Reveal, SectionHeading } from "./primitives";
import { axisMoneyFor, bdt, bdtCompact, count, multiple, pct } from "@/lib/model/format";
import { cn } from "@/lib/utils";

const GRID = "var(--border)";
const AXIS = "var(--muted-foreground)";
const axisProps = {
  stroke: AXIS,
  tickLine: false,
  axisLine: false,
  tick: { fontSize: 11, fontFamily: "var(--font-mono)" },
} as const;

/* ------------------------------------------------------------------ */
/* Unit economics                                                      */
/* ------------------------------------------------------------------ */

export function UnitEconomicsSection() {
  const { model } = useModel();
  const u = model.unit;
  const stretch = u.registrationsPerCentre > 100;

  return (
    <section aria-labelledby="unit-economics">
      <SectionHeading
        eyebrow="Unit economics"
        title="Where the marketing budget becomes the constraint"
        note="The locked BDT 15,000/month marketing line buys a fixed number of installs. Everything above that has to come off a Collab Centre counter."
        source="Unit_Economics"
        action={
          <Badge variant={stretch ? "warning" : "success"}>
            {stretch ? <TriangleAlert className="h-3 w-3" /> : <CheckCircle2 className="h-3 w-3" />}
            {u.acquisitionVerdict}
          </Badge>
        }
      />

      <div className="grid min-w-0 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Reveal>
          <Card className="h-full">
            <CardHeader className="pb-2">
              <CardTitle>The acquisition ceiling</CardTitle>
              <CardDescription>Test this before committing to the growth curve.</CardDescription>
            </CardHeader>
            <CardContent>
              <FigureRow
                label="Paid installs the budget affords"
                value={count(u.affordablePaidInstalls)}
                hint={`BDT 15,000 ÷ ${bdt(u.paidInstallCost)} CPI`}
              />
              <FigureRow label="Month-12 new users required" value={count(u.month12NewUsersRequired)} />
              <FigureRow
                label="Non-paid users needed per month"
                value={count(u.nonPaidUsersNeeded)}
                tone="warn"
                hint="Collab Centres, referral and organic must deliver this"
              />
              <FigureRow
                label="Registrations per Collab Centre"
                value={count(u.registrationsPerCentre, 1)}
                tone={stretch ? "bad" : "good"}
                hint="If one partner shop cannot sign up this many verified users a month, the Month-12 number is fiction"
              />
              <div className="mt-4 rounded-lg bg-flag/10 p-3 text-xs leading-relaxed text-flag">
                Pilot two Collab Centres for one month before you commit this curve to an investor.
                It is the cheapest test in the whole plan and it validates the largest single
                assumption.
              </div>
            </CardContent>
          </Card>
        </Reveal>

        <Reveal delay={0.06}>
          <Card className="h-full">
            <CardHeader className="pb-2">
              <CardTitle>Cost to acquire, value returned</CardTitle>
              <CardDescription>
                Blended across both channels — not the marketing line divided by signups, which
                flatters the business.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <FigureRow
                label="Blended CAC (fully loaded)"
                value={bdt(u.blendedCac)}
                hint={`${pct(0.25, 0)} paid at ${bdt(12)} · ${pct(0.75, 0)} offline at ${bdt(35)}`}
              />
              <FigureRow label="Contribution per user / month" value={bdt(u.contributionPerUser)} />
              <FigureRow
                label="Average user lifetime"
                value={`${u.averageLifetimeMonths.toFixed(0)} months`}
                hint="4%/month churn — health records carry switching cost"
              />
              <FigureRow label="Lifetime value" value={bdt(u.ltv)} tone="good" />
              <FigureRow
                label="LTV : CAC"
                value={multiple(u.ltvCacRatio)}
                tone={u.ltvCacRatio >= 3 ? "good" : "bad"}
              />
              <FigureRow
                label="CAC payback"
                value={`${u.paybackMonths.toFixed(1)} months`}
                tone={u.paybackMonths <= 12 ? "good" : "bad"}
              />
              <FigureRow
                label="Implied Y1 acquisition spend"
                value={bdt(u.impliedAcquisitionSpend)}
                tone="warn"
                hint="Against a BDT 1.20 L marketing line — the gap is field cost absorbed by Collab Centre commission, not cash"
              />
            </CardContent>
          </Card>
        </Reveal>

        <Reveal delay={0.12}>
          <Card className="h-full">
            <CardHeader className="pb-2">
              <CardTitle>LTV : CAC across scenarios</CardTitle>
              <CardDescription>
                The ratio holds up in every case — it is the acquisition volume, not the economics
                per user, that breaks first.
              </CardDescription>
            </CardHeader>
            <CardContent className="pl-0 pr-4">
              <ScenarioRatioChart />
            </CardContent>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}

function ScenarioRatioChart() {
  const { comparison } = useModel();
  const data = ALL_SCENARIOS.map((s) => ({
    name: s,
    ltvCac: comparison[s].unit.ltvCacRatio,
    payback: comparison[s].unit.paybackMonths,
  }));

  return (
    <div className="h-[210px] sm:h-[280px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={data} margin={{ top: 8, right: 8, left: 4, bottom: 0 }}>
          <CartesianGrid stroke={GRID} strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="name" {...axisProps} />
          <YAxis {...axisProps} width={36} />
          <RTooltip
            content={
              <ChartTooltip
                labelPrefix=""
                formatter={(n, key) => (key === "payback" ? `${n.toFixed(1)} mo` : multiple(n))}
              />
            }
          />
          <Legend wrapperStyle={{ fontSize: 12, paddingTop: 8 }} iconType="circle" iconSize={8} />
          <Bar dataKey="ltvCac" name="LTV : CAC" radius={[6, 6, 0, 0]} barSize={38} animationDuration={800}>
            {data.map((d) => (
              <Cell key={d.name} fill={d.ltvCac >= 3 ? "#22C55E" : d.ltvCac >= 1 ? "#F59E0B" : "#EF4444"} />
            ))}
          </Bar>
          <Line
            type="monotone"
            dataKey="payback"
            name="Payback (months)"
            stroke="#A855F7"
            strokeWidth={2.5}
            dot={{ r: 3.5, strokeWidth: 0, fill: "#A855F7" }}
            animationDuration={1100}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Scenario comparison                                                 */
/* ------------------------------------------------------------------ */

export function ScenarioSection() {
  const { comparison, scenario, setScenario } = useModel();

  const rows: Array<{
    label: string;
    hint?: string;
    get: (m: (typeof comparison)["Base"]) => string;
    emphasis?: boolean;
  }> = [
    { label: "Cumulative registered users", get: (m) => count(m.months[11].cumulativeRegistered) },
    { label: "Monthly active users", get: (m) => count(m.months[11].mau) },
    { label: "Paying subscribers", get: (m) => count(m.months[11].payingSubscribers) },
    { label: "Active Collab Centres", get: (m) => count(m.months[11].collabCentres) },
    { label: "Year 1 net revenue", get: (m) => bdt(m.totals.netRevenue), emphasis: true },
    { label: "Year 1 gross profit", get: (m) => bdt(m.totals.grossProfit) },
    { label: "Gross margin", get: (m) => pct(m.totals.grossMargin) },
    {
      label: "Fixed opex (locked, identical)",
      get: (m) => bdt(-m.totals.fixedOpex),
      hint: "Same in all three cases — the founder's figures do not flex with the scenario",
    },
    { label: "Variable cost / COGS", get: (m) => bdt(-m.totals.variableCost) },
    { label: "Year 1 EBITDA", get: (m) => bdt(m.totals.ebitda), emphasis: true },
    { label: "Cash at Month 12", get: (m) => bdt(m.totals.closingCash), emphasis: true },
    {
      label: "First EBITDA-positive month",
      get: (m) => (m.totals.firstEbitdaPositiveMonth ? `M${m.totals.firstEbitdaPositiveMonth}` : "None in Y1"),
    },
    { label: "Year 3 net revenue", get: (m) => bdt(m.years.y3.netRevenue) },
  ];

  return (
    <section aria-labelledby="scenarios">
      <SectionHeading
        eyebrow="Scenario engine"
        title="All three cases, computed side by side"
        note="Click a column to make it the live scenario for the whole dashboard. The Conservative case is not a formality — it is what happens if the marketing budget is the only growth engine and the Collab Centre partnerships are slow to sign."
        source="Scenarios, recomputed month by month"
      />

      <Reveal>
        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="min-w-[220px] pl-5">Metric</TableHead>
                  {ALL_SCENARIOS.map((s) => (
                    <TableHead key={s} className="text-right">
                      <button
                        onClick={() => setScenario(s)}
                        className={cn(
                          "min-h-11 w-full rounded-md px-2 py-1 text-[11px] font-bold uppercase tracking-wider transition-colors sm:min-h-0 sm:w-auto",
                          s === scenario
                            ? "bg-primary text-primary-foreground"
                            : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                        )}
                      >
                        {s}
                      </button>
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((r) => (
                  <TableRow key={r.label}>
                    <TableCell className="whitespace-normal pl-5">
                      <span className={cn("text-sm", r.emphasis && "font-semibold")}>{r.label}</span>
                      {r.hint ? (
                        <p className="mt-0.5 text-[11px] leading-snug text-muted-foreground">{r.hint}</p>
                      ) : null}
                    </TableCell>
                    {ALL_SCENARIOS.map((s) => (
                      <TableCell
                        key={s}
                        className={cn(
                          "tnum text-right font-mono text-sm",
                          r.emphasis && "font-bold",
                          s === scenario && "bg-primary/5",
                        )}
                      >
                        {r.get(comparison[s])}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
                <TableRow className="hover:bg-transparent">
                  <TableCell className="pl-5 text-sm font-semibold">Verdict</TableCell>
                  {ALL_SCENARIOS.map((s) => {
                    const v = comparison[s].totals.runwayVerdict;
                    const bad = v.startsWith("CASH-NEGATIVE") || v.startsWith("TIGHT");
                    return (
                      <TableCell key={s} className={cn("text-right", s === scenario && "bg-primary/5")}>
                        <Badge variant={bad ? "warning" : "success"} className="whitespace-normal text-right">
                          {v}
                        </Badge>
                      </TableCell>
                    );
                  })}
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Three-year projection                                               */
/* ------------------------------------------------------------------ */

export function ThreeYearSection() {
  const { model } = useModel();
  const y = model.years;

  const data = [y.y1, y.y2, y.y3].map((yr) => ({
    label: yr.label,
    revenue: yr.netRevenue,
    grossProfit: yr.grossProfit,
    fixedOpex: yr.fixedOpex,
    ebitda: yr.ebitda,
    margin: yr.ebitdaMargin * 100,
  }));
  const yearAxis = axisMoneyFor(
    Math.max(...data.flatMap((d) => [d.revenue, d.grossProfit, Math.abs(d.fixedOpex)]), 1),
  );

  return (
    <section aria-labelledby="three-year">
      <SectionHeading
        eyebrow="Years 1–3"
        title="Driven off the Month-12 exit run-rate, not off hope"
        note="Years 2 and 3 assume a second raise. The BDT 19.30 lakh funds Year 1 only — to the point where the company is EBITDA positive and can raise on evidence rather than on a deck."
        source="Y2_Y3_Projection"
        action={
          <Badge variant="default">
            3-year cumulative {bdtCompact(y.cumulativeRevenue)}
          </Badge>
        }
      />

      <div className="grid min-w-0 gap-4 xl:grid-cols-5">
        <Reveal className="xl:col-span-3">
          <Card className="h-full">
            <CardHeader className="pb-2">
              <CardTitle>Revenue, cost and EBITDA by year</CardTitle>
              <CardDescription>
                Year 3 EBITDA margin dips below Year 2 because the cost base steps up for regional
                expansion, clinical and regulatory hires, DGDA registration and ISO 13485 groundwork.
                That is a deliberate reinvestment, not a deterioration.
              </CardDescription>
            </CardHeader>
            <CardContent className="pl-0 pr-4">
              <div className="h-[215px] w-full sm:h-[300px] lg:h-[330px]">
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={data} margin={{ top: 8, right: 8, left: 4, bottom: 0 }}>
                    <CartesianGrid stroke={GRID} strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="label" {...axisProps} />
                    <YAxis yAxisId="l" {...axisProps} tickFormatter={yearAxis} width={54} />
                    <YAxis
                      yAxisId="r"
                      orientation="right"
                      {...axisProps}
                      tickFormatter={(v) => `${v.toFixed(0)}%`}
                      width={44}
                    />
                    <RTooltip
                      content={
                        <ChartTooltip
                          labelPrefix=""
                          formatter={(n, key) => (key === "margin" ? `${n.toFixed(1)}%` : bdt(n))}
                        />
                      }
                    />
                    <Legend wrapperStyle={{ fontSize: 12, paddingTop: 8 }} iconType="circle" iconSize={8} />
                    <Bar yAxisId="l" dataKey="revenue" name="Net revenue" fill="#00D4AA" radius={[6, 6, 0, 0]} animationDuration={800} />
                    <Bar yAxisId="l" dataKey="grossProfit" name="Gross profit" fill="#0EA5E9" radius={[6, 6, 0, 0]} animationDuration={950} />
                    <Bar yAxisId="l" dataKey="fixedOpex" name="Fixed opex" fill="#EF4444" radius={[0, 0, 6, 6]} animationDuration={1100} />
                    <Line
                      yAxisId="r"
                      type="monotone"
                      dataKey="margin"
                      name="EBITDA margin %"
                      stroke="#A855F7"
                      strokeWidth={2.5}
                      dot={{ r: 4, strokeWidth: 0, fill: "#A855F7" }}
                      animationDuration={1300}
                    />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </Reveal>

        <Reveal delay={0.08} className="xl:col-span-2">
          <Card className="h-full">
            <CardHeader className="pb-2">
              <CardTitle>Summary</CardTitle>
              <CardDescription>
                Turnover means net revenue, not GTV. {bdtCompact(model.totals.gtv)} crosses the
                platform in Year 1; {bdtCompact(model.totals.netRevenue)} is what goes on the tax
                return and the VAT registration.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-0 sm:p-0">
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="pl-5">Line</TableHead>
                    <TableHead className="text-right">Year 1</TableHead>
                    <TableHead className="text-right">Year 2</TableHead>
                    <TableHead className="pr-5 text-right">Year 3</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[
                    ["Net revenue", (r: typeof y.y1) => bdtCompact(r.netRevenue), true],
                    ["Gross margin", (r: typeof y.y1) => pct(r.grossMargin), false],
                    ["Gross profit", (r: typeof y.y1) => bdtCompact(r.grossProfit), false],
                    ["Fixed opex", (r: typeof y.y1) => bdtCompact(r.fixedOpex), false],
                    ["EBITDA", (r: typeof y.y1) => bdtCompact(r.ebitda), true],
                    ["EBITDA margin", (r: typeof y.y1) => pct(r.ebitdaMargin), false],
                  ].map(([label, fn, bold]) => (
                    <TableRow key={label as string}>
                      <TableCell className={cn("pl-5 text-sm", bold && "font-semibold")}>
                        {label as string}
                      </TableCell>
                      {[y.y1, y.y2, y.y3].map((yr, i) => {
                        const val = (fn as (r: typeof y.y1) => string)(yr);
                        return (
                          <TableCell
                            key={yr.label}
                            className={cn(
                              "tnum text-right font-mono text-sm",
                              bold && "font-bold",
                              i === 2 && "pr-5",
                              val.startsWith("(") || val.startsWith("-") ? "text-burn" : "",
                            )}
                          >
                            {val}
                          </TableCell>
                        );
                      })}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Market sizing                                                       */
/* ------------------------------------------------------------------ */

export function MarketSection() {
  const { model } = useModel();
  const m = model.market;

  const layers = [
    {
      key: "TAM",
      label: "Bangladesh healthtech, consolidated",
      value: m.tam,
      color: "#00D4AA",
      note: "Sector analyses put consolidated BD healthtech at roughly USD 600–750m, converted at ~120 BDT/USD.",
    },
    {
      key: "SAM",
      label: "Teleconsult + lab + pharmacy + ambulance",
      value: m.sam,
      color: "#0EA5E9",
      note: "28% of TAM. Excludes hospital IT, insurance tech, B2B pharma supply chain and device manufacturing.",
    },
    {
      key: "SOM",
      label: "Dhaka + 7 divisional cities, Years 1–3",
      value: m.som,
      color: "#A855F7",
      note: "35% of SAM. Collab Centres and ambulance dispatch are physical — you cannot serve a market you cannot reach.",
    },
  ];

  return (
    <section aria-labelledby="market">
      <SectionHeading
        eyebrow="Market sizing"
        title="Built bottom-up, narrowed on a stated filter at every layer"
        note="73% of Bangladeshi health spending is already out of pocket. People pay cash for healthcare today — that is the whole opportunity, and it is why an urban household's BDT 1,605/month out-of-pocket spend is the ceiling your pricing has to respect."
        source="Market_Sizing"
      />

      <div className="grid min-w-0 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Reveal className="lg:col-span-2">
          <Card className="h-full">
            <CardContent className="space-y-4 p-5 sm:p-6">
              {layers.map((l, i) => {
                const width = (l.value / m.tam) * 100;
                return (
                  <div key={l.key}>
                    <div className="mb-1.5 flex flex-wrap items-baseline justify-between gap-2">
                      <span className="flex items-center gap-2">
                        <span className="font-display text-sm font-bold" style={{ color: l.color }}>
                          {l.key}
                        </span>
                        <span className="text-xs text-muted-foreground">{l.label}</span>
                      </span>
                      <span className="tnum font-mono text-sm font-bold">{bdtCompact(l.value, 0)}</span>
                    </div>
                    <div className="h-8 w-full overflow-hidden rounded-lg bg-secondary">
                      <div
                        className="h-full rounded-lg transition-[width] duration-1000 ease-out"
                        style={{
                          width: `${width}%`,
                          background: `linear-gradient(90deg, ${l.color}, ${l.color}99)`,
                          transitionDelay: `${i * 120}ms`,
                        }}
                      />
                    </div>
                    <p className="mt-1.5 text-xs leading-snug text-muted-foreground">{l.note}</p>
                  </div>
                );
              })}

              <div className="mt-2 grid gap-3 border-t border-border/60 pt-4 sm:grid-cols-2">
                <div className="rounded-xl bg-thrive/5 p-3">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Year-1 share of SOM
                  </p>
                  <p className="tnum mt-1 font-mono text-2xl font-bold text-thrive">
                    {pct(m.y1ShareOfSom, 3)}
                  </p>
                </div>
                <div className="rounded-xl bg-collab/5 p-3">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Year-3 share of SOM
                  </p>
                  <p className="tnum mt-1 font-mono text-2xl font-bold text-collab">
                    {pct(m.y3ShareOfSom, 3)}
                  </p>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                A fraction of one percent. That is what makes this plan credible — it does not
                require you to beat DocTime, Shukhee or Praava. It requires you to take a rounding
                error off the edge of the market.
              </p>
            </CardContent>
          </Card>
        </Reveal>

        <Reveal delay={0.08}>
          <Card className="h-full">
            <CardHeader className="pb-2">
              <CardTitle>Who is already here</CardTitle>
              <CardDescription>
                113+ registered telemedicine startups in Bangladesh. Only 8 are funded.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                ["Shukhee", "Grameen distribution, overlapping services. Name collision risk.", "danger"],
                ["DocTime", "Highest-volume teleconsult. The direct incumbent for your consult line.", "warning"],
                ["Praava Health", "Hybrid clinic + app, USD 10.6m raised, ~150,000 patients. Owns the premium end.", "outline"],
                ["Arogga / MedEasy", "E-pharmacy at scale. Do not fight them on margin — integrate.", "outline"],
                ["Tonic (Grameenphone)", "Subscription health on telco billing rails, 84m subscribers to sell into.", "warning"],
                ["Sastho Batayon 16263", "Government, free, phone-based. Sets the price floor at zero for basic triage.", "outline"],
              ].map(([name, note, variant]) => (
                <div key={name as string} className="border-b border-border/50 pb-3 last:border-0 last:pb-0">
                  <div className="mb-1 flex items-center gap-2">
                    <span className="text-sm font-semibold">{name as string}</span>
                    <Badge variant={variant as never} className="text-[10px]">
                      {variant === "danger" ? "collision" : variant === "warning" ? "watch" : "field"}
                    </Badge>
                  </div>
                  <p className="text-xs leading-snug text-muted-foreground">{note as string}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
