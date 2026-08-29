"use client";

import * as React from "react";
import { Bar, BarChart, Cell, LabelList, ResponsiveContainer, XAxis, YAxis, Tooltip as RTooltip, CartesianGrid } from "recharts";
import { FileSignature, KeyRound, PenLine, ShieldCheck, Users } from "lucide-react";
import { useModel } from "@/lib/store";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/dashboard/card";
import { Badge } from "@/components/ui/dashboard/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/dashboard/table";
import { ChartTooltip, Reveal, SectionHeading } from "./primitives";
import { axisMoneyFor, bdt, bdtCompact, multiple, pct } from "@/lib/model/format";

const GRID = "var(--border)";
const AXIS = "var(--muted-foreground)";
const axisProps = {
  stroke: AXIS,
  tickLine: false,
  axisLine: false,
  tick: { fontSize: 11, fontFamily: "var(--font-mono)" },
} as const;

export function CapTableSection() {
  const { model } = useModel();
  const v = model.valuation;

  const proposed = [
    { name: "Founder(s)", value: 0.8, color: "#00D4AA" },
    { name: "ESOP pool", value: 0, color: "#0EA5E9" },
    { name: "Investor", value: 0.2, color: "#A855F7" },
  ];
  const recommended = [
    { name: "Founder(s)", value: 0.7, color: "#00D4AA" },
    { name: "ESOP pool", value: 0.1, color: "#0EA5E9" },
    { name: "Investor", value: 0.2, color: "#A855F7" },
  ];

  const returns = v.cases.map((c) => ({
    label: c.label,
    investorValue: c.investorValue,
    multiple: c.multipleOnInvestment,
    exitMultiple: c.exitMultiple,
    stake: c.investorStake,
    impliedValue: c.impliedValue,
  }));
  const returnAxis = axisMoneyFor(Math.max(...returns.map((r) => r.investorValue), 1));

  return (
    <section aria-labelledby="cap-table">
      <SectionHeading
        eyebrow="Cap table & return"
        title="Who owns what, and what the investor gets back"
        note="Dilution assumes a Year-2 growth round with no participation rights. The exit multiple is applied to Year-3 net revenue from the live model, so it moves with the scenario."
        source="Cap_Table_Valuation"
      />

      <div className="grid min-w-0 gap-4 xl:grid-cols-5">
        <Reveal className="xl:col-span-2">
          <Card className="h-full">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2">
                <Users className="h-4 w-4 text-clinic" />
                Ownership
              </CardTitle>
              <CardDescription>
                The recommended column carves an option pool out of the founder&rsquo;s stake{" "}
                <em>before</em> the round, which is standard.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <OwnershipBar title="As proposed" rows={proposed} />
              <OwnershipBar title="Recommended" rows={recommended} highlight />
              <p className="rounded-lg bg-collab/5 p-3 text-xs leading-relaxed text-muted-foreground">
                Four unpaid interns and three unpaid co-leads. Equity is the only currency you have
                for them right now. Without a pool you will lose the team in Year 2, and you will be
                negotiating it from a weaker position after the investor is already on the register.
              </p>
            </CardContent>
          </Card>
        </Reveal>

        <Reveal delay={0.08} className="xl:col-span-3">
          <Card className="h-full">
            <CardHeader className="pb-2">
              <CardTitle>Investor return at Year 3</CardTitle>
              <CardDescription>
                On {bdtCompact(v.ask)} invested today for {pct(v.equity, 0)}, against Year-3 net
                revenue of {bdtCompact(model.years.y3.netRevenue)}.
              </CardDescription>
            </CardHeader>
            <CardContent className="pl-0 pr-4">
              <div className="h-[190px] sm:h-[230px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={returns} margin={{ top: 20, right: 8, left: 4, bottom: 0 }}>
                    <CartesianGrid stroke={GRID} strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="label" {...axisProps} />
                    <YAxis {...axisProps} tickFormatter={returnAxis} width={56} />
                    <RTooltip content={<ChartTooltip labelPrefix="" formatter={(n) => bdt(n)} />} />
                    <Bar dataKey="investorValue" name="Investor stake value" radius={[8, 8, 0, 0]} barSize={64} animationDuration={900}>
                      {returns.map((r) => (
                        <Cell
                          key={r.label}
                          fill={r.label === "Downside" ? "#F59E0B" : r.label === "Base" ? "#00D4AA" : "#22C55E"}
                        />
                      ))}
                      <LabelList
                        dataKey="multiple"
                        position="top"
                        formatter={(v) => multiple(Number(v), 1)}
                        style={{ fontSize: 12, fontWeight: 700, fill: AXIS }}
                      />
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="pl-5">Case</TableHead>
                    <TableHead className="text-right">Exit multiple</TableHead>
                    <TableHead className="text-right">Company value</TableHead>
                    <TableHead className="text-right">Stake</TableHead>
                    <TableHead className="pr-5 text-right">Return</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {returns.map((r) => (
                    <TableRow key={r.label}>
                      <TableCell className="pl-5 text-sm font-medium">{r.label}</TableCell>
                      <TableCell className="tnum text-right font-mono text-sm">
                        {multiple(r.exitMultiple, 0)}
                      </TableCell>
                      <TableCell className="tnum text-right font-mono text-sm">
                        {bdtCompact(r.impliedValue)}
                      </TableCell>
                      <TableCell className="tnum text-right font-mono text-sm">{pct(r.stake, 0)}</TableCell>
                      <TableCell className="tnum pr-5 text-right font-mono text-sm font-bold text-thrive">
                        {multiple(r.multiple, 1)}
                      </TableCell>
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

function OwnershipBar({
  title,
  rows,
  highlight,
}: {
  title: string;
  rows: Array<{ name: string; value: number; color: string }>;
  highlight?: boolean;
}) {
  return (
    <div>
      <div className="mb-2 flex items-center gap-2">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          {title}
        </p>
        {highlight ? <Badge variant="success">Recommended</Badge> : null}
      </div>
      <div className="flex h-9 w-full overflow-hidden rounded-lg">
        {rows
          .filter((r) => r.value > 0)
          .map((r) => (
            <div
              key={r.name}
              className="flex items-center justify-center text-[11px] font-bold text-white transition-[flex-grow] duration-700 ease-out"
              style={{ flexGrow: r.value, background: r.color }}
              title={`${r.name} ${pct(r.value, 0)}`}
            >
              {r.value >= 0.1 ? pct(r.value, 0) : null}
            </div>
          ))}
      </div>
      <div className="mt-2 flex flex-wrap gap-3">
        {rows.map((r) => (
          <span key={r.name} className="flex items-center gap-1.5 text-xs">
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: r.color }} />
            <span className="text-muted-foreground">{r.name}</span>
            <span className="tnum font-mono font-semibold">{pct(r.value, 0)}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Deal terms                                                          */
/* ------------------------------------------------------------------ */

const TERMS = [
  {
    icon: FileSignature,
    title: "A BDT 500 stamp is not a share transfer",
    body: "A non-judicial stamp records a promise. It does not move shares. You need a Share Subscription Agreement, a Shareholders' Agreement, a board resolution allotting shares, and RJSC Form XII filed. Without those the investor owns nothing enforceable and you have taken money against an unregistered claim — the fastest route to a dispute.",
    tone: "danger" as const,
  },
  {
    icon: KeyRound,
    title: "Dual-signature on every withdrawal will kill you",
    body: "Requiring the investor's signature for a BDT 10,000 electricity bill means every routine payment waits on someone else's calendar. Replace it with joint control on tranche release only, a single-signature operating account funded monthly up to BDT 1.5 lakh, full monthly reporting, and investor consent above the cap or for any capital item.",
    tone: "warning" as const,
  },
  {
    icon: ShieldCheck,
    title: "The 50/50 walk-away clause is unenforceable",
    body: "\"Investor can leave with half the money at 6 months\" is neither equity nor a loan, so it is not a recognised instrument. Replace it with a milestone-gated second tranche: BDT 9.65 lakh at signing, BDT 9.65 lakh on app v1 live plus 5,000 registered users plus 15 Collab Centres signed. Miss the milestones and the investor simply does not fund — clean, standard, no refund fight.",
    tone: "warning" as const,
  },
  {
    icon: PenLine,
    title: "Assign the IP to the company before the money lands",
    body: "The CNN models, the RAG agent, the Sentinel firmware and the Shukh codebase must sit with the company, not personally with whoever wrote them. Do this before the funds arrive, not after — and write the milestone definitions, the measurement method and the verifier into the agreement while everyone still agrees on what they mean.",
    tone: "default" as const,
  },
];

export function DealTermsSection() {
  return (
    <section id="deal-terms" aria-labelledby="deal-terms">
      <SectionHeading
        eyebrow="Before you sign"
        title="Four terms to fix while you still have leverage"
        note="These are structural, not cosmetic. Each one is cheaper to fix now than to renegotiate after the money is in the account."
        source="Cap_Table_Valuation, deal terms block"
      />
      <div className="grid min-w-0 gap-4 sm:grid-cols-2">
        {TERMS.map((t, i) => (
          <Reveal key={t.title} delay={i * 0.06}>
            <Card className="h-full">
              <CardContent className="p-5">
                <div className="mb-2 flex items-start gap-3">
                  <span
                    className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${
                      t.tone === "danger"
                        ? "bg-burn/10 text-burn"
                        : t.tone === "warning"
                          ? "bg-flag/15 text-flag"
                          : "bg-clinic/10 text-clinic"
                    }`}
                  >
                    <t.icon className="h-[18px] w-[18px]" />
                  </span>
                  <h3 className="mt-1 font-display text-sm font-bold leading-snug">{t.title}</h3>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">{t.body}</p>
              </CardContent>
            </Card>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
