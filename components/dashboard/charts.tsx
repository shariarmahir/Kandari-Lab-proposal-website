"use client";

import * as React from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Legend,
  Line,
  Pie,
  PieChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip as RTooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useModel } from "@/lib/store";
import type { MonthRow } from "@/lib/model/engine";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/dashboard/card";
import { Badge } from "@/components/ui/dashboard/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/dashboard/tabs";
import { ChartTooltip, FigureRow, Reveal, SectionHeading } from "./primitives";
import { useIsMobile } from "./use-breakpoint";
import { axisMoneyFor, bdt, bdtCompact, count, pct } from "@/lib/model/format";

const GRID = "var(--border)";
const AXIS = "var(--muted-foreground)";

const axisProps = {
  stroke: AXIS,
  tickLine: false,
  axisLine: false,
  tick: { fontSize: 11, fontFamily: "var(--font-mono)" },
} as const;

/**
 * Axis config for the current viewport.
 *
 * Recharts silently drops ticks that would collide, which on a phone leaves
 * the x-axis completely unlabelled. Showing every Nth tick keeps the axis
 * readable instead, and a smaller font buys back horizontal room.
 */
function useAxis(mobile: boolean) {
  return React.useMemo(
    () => ({
      x: {
        ...axisProps,
        tick: { fontSize: mobile ? 9 : 11, fontFamily: "var(--font-mono)" },
        interval: mobile ? (1 as const) : ("preserveStartEnd" as const),
        minTickGap: mobile ? 2 : 5,
      },
      y: {
        ...axisProps,
        tick: { fontSize: mobile ? 9 : 11, fontFamily: "var(--font-mono)" },
        width: mobile ? 38 : 52,
      },
    }),
    [mobile],
  );
}

/** Every tick on one axis must share a unit, so lock the formatter to the series max. */
function axisFor(...values: number[]) {
  return axisMoneyFor(Math.max(...values.map(Math.abs), 1));
}

/* ------------------------------------------------------------------ */
/* Revenue & profitability                                             */
/* ------------------------------------------------------------------ */

export function RevenueSection() {
  const { model } = useModel();
  const mobile = useIsMobile();
  const axis = useAxis(mobile);
  const t = model.totals;

  const data = model.months.map((m) => ({
    label: m.label,
    netRevenue: m.netRevenue,
    grossProfit: m.grossProfit,
    ebitda: m.ebitda,
    fixedOpex: m.fixedOpex,
    variableCost: m.variableCost,
  }));

  const mix = [
    { name: "Collab Centre", value: total(model.months, "revCollab"), color: "#A855F7" },
    { name: "Subscription", value: total(model.months, "revSubscription"), color: "#00D4AA" },
    { name: "Sentinel hardware", value: total(model.months, "revAuraHardware"), color: "#EF4444" },
    { name: "Lab tests", value: total(model.months, "revLab"), color: "#0EA5E9" },
    { name: "E-shop", value: total(model.months, "revShop"), color: "#F59E0B" },
    { name: "Consultations", value: total(model.months, "revConsult"), color: "#22D3EE" },
    { name: "Sentinel care plans", value: total(model.months, "revAuraCare"), color: "#EC4899" },
    { name: "Ambulance", value: total(model.months, "revAmbulance"), color: "#71717A" },
  ]
    .filter((d) => d.value > 0)
    .sort((a, b) => b.value - a.value);

  const breakeven = t.firstEbitdaPositiveMonth;
  const revAxis = axisFor(
    ...data.map((d) => d.netRevenue),
    ...data.map((d) => d.ebitda),
    ...data.map((d) => d.fixedOpex),
  );

  return (
    <section aria-labelledby="revenue">
      <SectionHeading
        eyebrow="Profit & loss"
        title="Revenue against the cost of earning it"
        note="Gross profit is the honest line — it strips out the near-zero-margin hardware and the transaction fees the source plan never counted."
        source="PL_Year1, Revenue_Build, Cost_Build"
        action={
          breakeven ? (
            <Badge variant="success">EBITDA-positive from M{breakeven}</Badge>
          ) : (
            <Badge variant="danger">No EBITDA-positive month in Year 1</Badge>
          )
        }
      />

      <div className="grid min-w-0 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <Reveal className="xl:col-span-2">
          <Card className="h-full">
            <CardHeader className="pb-2">
              <CardTitle>Monthly revenue, gross profit and EBITDA</CardTitle>
              <CardDescription>
                Fixed opex is a flat wall at {bdtCompact(model.months[11].fixedOpex)}/month. The
                question is only when gross profit clears it.
              </CardDescription>
            </CardHeader>
            <CardContent className="pl-0 pr-4">
              <div className="h-[230px] w-full sm:h-[320px] lg:h-[360px]">
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={data} margin={{ top: 8, right: 8, left: 4, bottom: 0 }}>
                    <defs>
                      <linearGradient id="gRev" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#00D4AA" stopOpacity={0.32} />
                        <stop offset="100%" stopColor="#00D4AA" stopOpacity={0.02} />
                      </linearGradient>
                      <linearGradient id="gGp" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#0EA5E9" stopOpacity={0.3} />
                        <stop offset="100%" stopColor="#0EA5E9" stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid stroke={GRID} strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="label" {...axis.x} />
                    <YAxis {...axis.y} tickFormatter={revAxis} />
                    <ReferenceLine y={0} stroke={GRID} />
                    <ReferenceLine
                      y={model.months[11].fixedOpex}
                      stroke="#EF4444"
                      strokeDasharray="4 4"
                      strokeOpacity={0.7}
                      label={{
                        value: "fixed opex",
                        position: "insideTopRight",
                        fill: "#EF4444",
                        fontSize: 10,
                      }}
                    />
                    {breakeven ? (
                      <ReferenceLine
                        x={`M${breakeven}`}
                        stroke="#22C55E"
                        strokeDasharray="3 3"
                        label={{ value: "breakeven", position: "insideTop", fill: "#22C55E", fontSize: 10 }}
                      />
                    ) : null}
                    <RTooltip
                      content={<ChartTooltip formatter={(n) => bdt(n)} />}
                      cursor={{ stroke: GRID, strokeWidth: 1 }}
                    />
                    <Legend
                      wrapperStyle={{ fontSize: 12, paddingTop: 8 }}
                      iconType="circle"
                      iconSize={8}
                    />
                    <Area
                      type="monotone"
                      dataKey="netRevenue"
                      name="Net revenue"
                      stroke="#00D4AA"
                      strokeWidth={2.5}
                      fill="url(#gRev)"
                      animationDuration={900}
                    />
                    <Area
                      type="monotone"
                      dataKey="grossProfit"
                      name="Gross profit"
                      stroke="#0EA5E9"
                      strokeWidth={2}
                      fill="url(#gGp)"
                      animationDuration={1100}
                    />
                    <Line
                      type="monotone"
                      dataKey="ebitda"
                      name="EBITDA"
                      stroke="#A855F7"
                      strokeWidth={2.5}
                      dot={{ r: 2.5, strokeWidth: 0, fill: "#A855F7" }}
                      activeDot={{ r: 5 }}
                      animationDuration={1300}
                    />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </Reveal>

        <Reveal delay={0.08}>
          <Card className="h-full">
            <CardHeader className="pb-2">
              <CardTitle>Year 1 revenue mix</CardTitle>
              <CardDescription>
                Where the {bdtCompact(t.netRevenue)} actually comes from.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[170px] w-full sm:h-[190px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={mix}
                      dataKey="value"
                      nameKey="name"
                      innerRadius="58%"
                      outerRadius="88%"
                      paddingAngle={2}
                      stroke="none"
                      animationDuration={900}
                    >
                      {mix.map((d) => (
                        <Cell key={d.name} fill={d.color} />
                      ))}
                    </Pie>
                    <RTooltip
                      content={
                        <ChartTooltip
                          labelPrefix=""
                          formatter={(n) => `${bdtCompact(n)} · ${pct(n / Math.max(1, t.netRevenue))}`}
                        />
                      }
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-2 space-y-1.5">
                {mix.slice(0, 5).map((d) => (
                  <div key={d.name} className="flex items-center justify-between gap-3 text-xs">
                    <span className="flex min-w-0 items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full"
                        style={{ background: d.color }}
                      />
                      <span className="truncate text-muted-foreground">{d.name}</span>
                    </span>
                    <span className="tnum shrink-0 font-mono font-semibold">
                      {pct(d.value / Math.max(1, t.netRevenue), 0)}
                    </span>
                  </div>
                ))}
                {mix.length > 5 ? (
                  <p className="pt-1 text-[11px] text-muted-foreground">
                    +{mix.length - 5} smaller lines
                  </p>
                ) : null}
              </div>
            </CardContent>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}

type NumericMonthKey = {
  [K in keyof MonthRow]: MonthRow[K] extends number ? K : never;
}[keyof MonthRow];

function total(months: MonthRow[], key: NumericMonthKey) {
  return months.reduce((a, m) => a + m[key], 0);
}

/* ------------------------------------------------------------------ */
/* Runway                                                              */
/* ------------------------------------------------------------------ */

export function RunwaySection() {
  const { model } = useModel();
  const mobile = useIsMobile();
  const axis = useAxis(mobile);
  const t = model.totals;

  const data = model.months.map((m) => ({
    label: m.label,
    closingCash: m.closingCash,
    netCashMovement: m.netCashMovement,
    trancheIn: m.trancheIn,
    burn: -m.ebitda,
  }));
  const cashAxis = axisFor(
    ...data.map((d) => d.closingCash),
    ...data.map((d) => d.trancheIn),
    ...data.map((d) => d.netCashMovement),
  );

  return (
    <section aria-labelledby="runway">
      <SectionHeading
        eyebrow="Cash & runway"
        title="The sheet an investor reads first"
        note="Tranche money in, burn out, closing balance. The low point is the number that decides whether the round is sized correctly."
        source="Cashflow_Runway"
        action={
          <Badge variant={t.lowestCashMonth.closingCash < 0 ? "danger" : "success"}>
            Low point {bdtCompact(t.lowestCashMonth.closingCash)} at {t.lowestCashMonth.label}
          </Badge>
        }
      />

      <div className="grid min-w-0 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <Reveal className="xl:col-span-2">
          <Card className="h-full">
            <CardHeader className="pb-2">
              <CardTitle>Closing cash by month</CardTitle>
              <CardDescription>
                Tranche 1 lands in M1, Tranche 2 in M{model.months.findIndex((m) => m.month > 1 && m.trancheIn > 0) + 1}.
                Between them the balance falls to{" "}
                {bdtCompact(model.totals.lowestCashMonth.closingCash)} at M
                {model.totals.lowestCashMonth.month}.
              </CardDescription>
            </CardHeader>
            <CardContent className="pl-0 pr-4">
              <div className="h-[215px] w-full sm:h-[300px] lg:h-[340px]">
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={data} margin={{ top: 8, right: 8, left: 4, bottom: 0 }}>
                    <defs>
                      <linearGradient id="gCash" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#22C55E" stopOpacity={0.34} />
                        <stop offset="100%" stopColor="#22C55E" stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid stroke={GRID} strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="label" {...axis.x} />
                    <YAxis {...axis.y} tickFormatter={cashAxis} />
                    <ReferenceLine y={0} stroke="#EF4444" strokeWidth={1.5} />
                    <RTooltip content={<ChartTooltip formatter={(n) => bdt(n)} />} />
                    <Legend wrapperStyle={{ fontSize: 12, paddingTop: 8 }} iconType="circle" iconSize={8} />
                    <Bar
                      dataKey="trancheIn"
                      name="Tranche in"
                      fill="#A855F7"
                      radius={[4, 4, 0, 0]}
                      barSize={22}
                      animationDuration={700}
                    />
                    <Area
                      type="monotone"
                      dataKey="closingCash"
                      name="Closing cash"
                      stroke="#22C55E"
                      strokeWidth={2.5}
                      fill="url(#gCash)"
                      animationDuration={1100}
                    />
                    <Line
                      type="monotone"
                      dataKey="netCashMovement"
                      name="Net cash movement"
                      stroke="#F59E0B"
                      strokeWidth={2}
                      dot={false}
                      animationDuration={1300}
                    />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </Reveal>

        <Reveal delay={0.08}>
          <Card className="h-full">
            <CardHeader className="pb-2">
              <CardTitle>Runway summary</CardTitle>
              <CardDescription>{t.runwayVerdict}</CardDescription>
            </CardHeader>
            <CardContent>
              <FigureRow label="Total capital raised" value={bdt(model.valuation.ask)} />
              <FigureRow label="Year-1 net revenue" value={bdt(t.netRevenue)} tone="good" />
              <FigureRow label="Year-1 cash cost" value={bdt(-t.totalCashCost)} tone="bad" />
              <FigureRow
                label="Net Year-1 burn"
                value={bdt(t.netBurn)}
                tone={t.netBurn > 0 ? "bad" : "good"}
              />
              <FigureRow
                label="Cash remaining at M12"
                value={bdt(t.closingCash)}
                tone={t.closingCash > 0 ? "good" : "bad"}
              />
              <FigureRow
                label="Month-12 burn rate"
                value={bdt(-model.months[11].ebitda)}
                hint={
                  model.months[11].ebitda > 0
                    ? "Negative burn — the month funds itself"
                    : "Still consuming cash at the end of Year 1"
                }
                tone={model.months[11].ebitda > 0 ? "good" : "bad"}
              />
              <p className="mt-4 rounded-lg bg-primary/5 p-3 text-xs leading-relaxed text-muted-foreground">
                Month 5 is the pinch point: {bdtCompact(model.months[4].closingCash)} left with no
                revenue yet. If Tranche 2 slips to Month 7 as the source plan implies, the company
                runs out of cash in Month 5. That single date is worth more scrutiny than any growth
                assumption in this model.
              </p>
            </CardContent>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Funnel & GTV                                                        */
/* ------------------------------------------------------------------ */

export function FunnelSection() {
  const { model } = useModel();
  const mobile = useIsMobile();
  const axis = useAxis(mobile);
  const last = model.months[11];

  const funnel = model.months.map((m) => ({
    label: m.label,
    registered: m.cumulativeRegistered,
    mau: m.mau,
    paying: m.payingSubscribers,
  }));

  const gtv = model.months.map((m) => ({
    label: m.label,
    gtv: m.gtv,
    netRevenue: m.netRevenue,
    takeRate: m.takeRate * 100,
  }));
  const gtvAxis = axisFor(...gtv.map((d) => d.gtv));

  return (
    <section aria-labelledby="funnel">
      <SectionHeading
        eyebrow="User funnel & platform volume"
        title="Every taka traces to a user count times a rate times a price"
        note="No top-down 'we capture 1% of the market' logic appears anywhere in this build."
        source="Revenue_Build sections 1, 2 and 4"
      />

      <Tabs defaultValue="funnel">
        <TabsList>
          <TabsTrigger value="funnel">User funnel</TabsTrigger>
          <TabsTrigger value="gtv">GTV vs net revenue</TabsTrigger>
          <TabsTrigger value="volumes">Transaction volumes</TabsTrigger>
        </TabsList>

        <TabsContent value="funnel">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle>Registered &rarr; active &rarr; paying</CardTitle>
              <CardDescription>
                At Month 12: {count(last.cumulativeRegistered)} registered,{" "}
                {count(last.mau)} monthly active ({pct(model.levers.mauRate, 0)}),{" "}
                {count(last.payingSubscribers)} paying ({pct(model.levers.payingRate, 1)} of active).
              </CardDescription>
            </CardHeader>
            <CardContent className="pl-0 pr-4">
              <div className="h-[215px] w-full sm:h-[300px] lg:h-[340px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={funnel} margin={{ top: 8, right: 8, left: 4, bottom: 0 }}>
                    <defs>
                      <linearGradient id="gReg" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#00D4AA" stopOpacity={0.28} />
                        <stop offset="100%" stopColor="#00D4AA" stopOpacity={0.02} />
                      </linearGradient>
                      <linearGradient id="gMau" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#0EA5E9" stopOpacity={0.3} />
                        <stop offset="100%" stopColor="#0EA5E9" stopOpacity={0.02} />
                      </linearGradient>
                      <linearGradient id="gPay" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#A855F7" stopOpacity={0.4} />
                        <stop offset="100%" stopColor="#A855F7" stopOpacity={0.04} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid stroke={GRID} strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="label" {...axis.x} />
                    <YAxis {...axis.y} tickFormatter={(v) => count(v)} />
                    <RTooltip content={<ChartTooltip formatter={(n) => count(n)} />} />
                    <Legend wrapperStyle={{ fontSize: 12, paddingTop: 8 }} iconType="circle" iconSize={8} />
                    <Area
                      type="monotone"
                      dataKey="registered"
                      name="Cumulative registered"
                      stroke="#00D4AA"
                      strokeWidth={2.5}
                      fill="url(#gReg)"
                      animationDuration={900}
                    />
                    <Area
                      type="monotone"
                      dataKey="mau"
                      name="Monthly active"
                      stroke="#0EA5E9"
                      strokeWidth={2.5}
                      fill="url(#gMau)"
                      animationDuration={1100}
                    />
                    <Area
                      type="monotone"
                      dataKey="paying"
                      name="Paying subscribers"
                      stroke="#A855F7"
                      strokeWidth={2.5}
                      fill="url(#gPay)"
                      animationDuration={1300}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="gtv">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle>Gross transaction value against what the company keeps</CardTitle>
              <CardDescription>
                {bdtCompact(model.totals.gtv)} crosses the platform in Year 1. The company keeps{" "}
                {bdtCompact(model.totals.netRevenue)} — a blended take rate of{" "}
                {pct(model.totals.takeRate)}. Never let these two be confused in a pitch.
              </CardDescription>
            </CardHeader>
            <CardContent className="pl-0 pr-4">
              <div className="h-[215px] w-full sm:h-[300px] lg:h-[340px]">
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={gtv} margin={{ top: 8, right: 8, left: 4, bottom: 0 }}>
                    <CartesianGrid stroke={GRID} strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="label" {...axis.x} />
                    <YAxis yAxisId="l" {...axis.y} tickFormatter={gtvAxis} />
                    <YAxis
                      yAxisId="r"
                      orientation="right"
                      {...axis.y}
                      tickFormatter={(v) => `${v.toFixed(0)}%`}
                      width={mobile ? 30 : 44}
                      domain={[0, 25]}
                      /* Two y-axes plus month labels do not fit a phone; the
                         percentage series stays readable in the tooltip. */
                      hide={mobile}
                    />
                    <RTooltip
                      content={
                        <ChartTooltip
                          formatter={(n, key) => (key === "takeRate" ? `${n.toFixed(2)}%` : bdt(n))}
                        />
                      }
                    />
                    <Legend wrapperStyle={{ fontSize: 12, paddingTop: 8 }} iconType="circle" iconSize={8} />
                    <Bar
                      yAxisId="l"
                      dataKey="gtv"
                      name="Gross transaction value"
                      fill="#3F3F46"
                      radius={[5, 5, 0, 0]}
                      animationDuration={800}
                    />
                    <Bar
                      yAxisId="l"
                      dataKey="netRevenue"
                      name="Net revenue kept"
                      fill="#00D4AA"
                      radius={[5, 5, 0, 0]}
                      animationDuration={1000}
                    />
                    <Line
                      yAxisId="r"
                      type="monotone"
                      dataKey="takeRate"
                      name="Take rate %"
                      stroke="#F59E0B"
                      strokeWidth={2.5}
                      dot={{ r: 2.5, strokeWidth: 0, fill: "#F59E0B" }}
                      animationDuration={1200}
                    />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="volumes">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle>Transactions per month</CardTitle>
              <CardDescription>
                Collab Centre routing is the highest-volume line and the cheapest to acquire — it is
                also the one most dependent on partnerships you have not signed yet.
              </CardDescription>
            </CardHeader>
            <CardContent className="pl-0 pr-4">
              <div className="h-[215px] w-full sm:h-[300px] lg:h-[340px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={model.months.map((m) => ({
                      label: m.label,
                      routed: m.routedPatients,
                      shop: m.shopOrders,
                      consult: m.consultations,
                      lab: m.labBookings,
                      ambulance: m.ambulanceBookings,
                    }))}
                    margin={{ top: 8, right: 8, left: 4, bottom: 0 }}
                  >
                    <CartesianGrid stroke={GRID} strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="label" {...axis.x} />
                    <YAxis {...axis.y} tickFormatter={(v) => count(v)} />
                    <RTooltip content={<ChartTooltip formatter={(n) => count(n, 1)} />} />
                    <Legend wrapperStyle={{ fontSize: 12, paddingTop: 8 }} iconType="circle" iconSize={8} />
                    <Bar dataKey="routed" stackId="v" name="Collab Centre routed" fill="#A855F7" animationDuration={800} />
                    <Bar dataKey="shop" stackId="v" name="E-shop orders" fill="#F59E0B" animationDuration={900} />
                    <Bar dataKey="consult" stackId="v" name="Consultations" fill="#00D4AA" animationDuration={1000} />
                    <Bar dataKey="lab" stackId="v" name="Lab bookings" fill="#0EA5E9" animationDuration={1100} />
                    <Bar
                      dataKey="ambulance"
                      stackId="v"
                      name="Ambulance"
                      fill="#EF4444"
                      radius={[5, 5, 0, 0]}
                      animationDuration={1200}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Cost structure                                                      */
/* ------------------------------------------------------------------ */

export function CostSection() {
  const { model } = useModel();
  const mobile = useIsMobile();
  const axis = useAxis(mobile);
  const t = model.totals;

  const data = model.months.map((m) => ({
    label: m.label,
    salaries: m.costSalaries,
    rent: m.costRent + m.costUtilities,
    marketing: m.costMarketing,
    bom: m.varAuraBom,
    cloud: m.varCloudAi,
    gateway: m.varGateway,
    other: m.varSms + m.varAppStore,
    capex: m.capex,
  }));
  const costAxis = axisFor(
    ...data.map((d) => d.salaries + d.rent + d.marketing + d.bom + d.cloud + d.gateway + d.other + d.capex),
  );

  return (
    <section aria-labelledby="costs">
      <SectionHeading
        eyebrow="Cost structure"
        title="What the source plan left out"
        note="Fixed opex is locked to the founder's figures with no salaries added. Variable cost — gateway fees, AI inference, SMS and device BOM — was entirely absent from the original and is the single largest omission the model corrects."
        source="Cost_Build sections 1, 2 and 3"
      />

      <div className="grid min-w-0 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <Reveal className="xl:col-span-2">
          <Card className="h-full">
            <CardHeader className="pb-2">
              <CardTitle>Monthly cash cost by component</CardTitle>
              <CardDescription>
                Total Year-1 cash out {bdtCompact(t.totalCashCost)} — {pct(t.fixedOpex / t.totalCashCost, 0)}{" "}
                fixed, {pct(t.variableCost / t.totalCashCost, 0)} variable, {pct(t.capex / t.totalCashCost, 0)}{" "}
                one-time capex.
              </CardDescription>
            </CardHeader>
            <CardContent className="pl-0 pr-4">
              <div className="h-[215px] w-full sm:h-[300px] lg:h-[340px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data} margin={{ top: 8, right: 8, left: 4, bottom: 0 }}>
                    <CartesianGrid stroke={GRID} strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="label" {...axis.x} />
                    <YAxis {...axis.y} tickFormatter={costAxis} />
                    <RTooltip content={<ChartTooltip formatter={(n) => bdt(n)} />} />
                    <Legend wrapperStyle={{ fontSize: 12, paddingTop: 8 }} iconType="circle" iconSize={8} />
                    <Bar dataKey="salaries" stackId="c" name="Salaries" fill="#00D4AA" animationDuration={700} />
                    <Bar dataKey="rent" stackId="c" name="Rent + utilities" fill="#38BDF8" animationDuration={800} />
                    <Bar dataKey="marketing" stackId="c" name="Marketing" fill="#A855F7" animationDuration={900} />
                    <Bar dataKey="bom" stackId="c" name="Sentinel BOM" fill="#EF4444" animationDuration={1000} />
                    <Bar dataKey="cloud" stackId="c" name="AI + cloud" fill="#0EA5E9" animationDuration={1100} />
                    <Bar dataKey="gateway" stackId="c" name="Gateway fees" fill="#F59E0B" animationDuration={1200} />
                    <Bar dataKey="other" stackId="c" name="SMS + app store" fill="#71717A" animationDuration={1300} />
                    <Bar
                      dataKey="capex"
                      stackId="c"
                      name="One-time capex"
                      fill="#FFFFFF"
                      radius={[5, 5, 0, 0]}
                      animationDuration={1400}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </Reveal>

        <Reveal delay={0.08}>
          <Card className="h-full">
            <CardHeader className="pb-2">
              <CardTitle>Year 1 cost lines</CardTitle>
              <CardDescription>Locked figures in blue on the workbook.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                Fixed — locked
              </p>
              <FigureRow label="Salaries (CEO, dev, IoT)" value={bdt(total(model.months, "costSalaries"))} />
              <FigureRow label="Rent + utilities" value={bdt(total(model.months, "costRent") + total(model.months, "costUtilities"))} />
              <FigureRow label="Marketing (from M5)" value={bdt(total(model.months, "costMarketing"))} />
              <FigureRow label="Interns (4, unpaid)" value={bdt(0)} tone="muted" hint="Equity is the only currency here — see the cap table" />

              <p className="mb-1 mt-4 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                Variable — added by the model
              </p>
              <FigureRow label="Sentinel device BOM" value={bdt(total(model.months, "varAuraBom"))} tone="bad" />
              <FigureRow label="Payment gateway (2% of GTV)" value={bdt(total(model.months, "varGateway"))} />
              <FigureRow
                label="AI inference + cloud"
                value={bdt(total(model.months, "varCloudAi"))}
                hint="Scales with MAU — the number-one cost risk at scale"
              />
              <FigureRow label="SMS / OTP" value={bdt(total(model.months, "varSms"))} />
              <FigureRow label="App store fees" value={bdt(total(model.months, "varAppStore"))} />

              <p className="mb-1 mt-4 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                One-time
              </p>
              <FigureRow label="Setup capex (M1)" value={bdt(t.capex)} />
            </CardContent>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}


