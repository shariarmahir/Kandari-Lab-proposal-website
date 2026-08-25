import { ScrambleText } from "@/components/scramble-text";

const tranches = [
  { label: "Tranche 1 — at signing", value: "৳8,00,000" },
  { label: "Tranche 2 — Month 6", value: "৳8,00,000" },
  { label: "One-time capex, Month 1", value: "৳2,00,000" },
  { label: "Fixed opex per month", value: "৳1,00,000 → ৳1,15,000" },
];

const capTable = [
  { label: "Founder", proposed: "80%", recommended: "70%", highlight: false },
  { label: "ESOP pool — team & interns", proposed: "0%", recommended: "10%", highlight: true },
  { label: "Investor", proposed: "20%", recommended: "20%", highlight: false },
];

const useOfFunds = [
  { label: "Salaries & office — ৳9,00,000", pct: "62%", width: 62, color: "#0B0C0D" },
  { label: "Marketing — ৳1,20,000", pct: "15%", width: 15, color: "#2E86F5" },
  { label: "Aura tooling & capex — ৳2,00,000", pct: "9%", width: 9, color: "rgba(46,134,245,0.45)" },
  { label: "Cloud, AI inference, contingency", pct: "14%", width: 14, color: "rgba(11,12,13,0.18)" },
];

export function TheAsk() {
  return (
    <section id="ask" className="border-t border-[rgba(11,12,13,0.08)] px-4 py-24 sm:px-8">
      <div className="mx-auto max-w-[1280px]">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(340px,1fr))] items-start gap-x-13 gap-y-7">
          <div>
            <div className="mb-4.5 inline-flex items-center gap-2 border border-[rgba(11,12,13,0.14)] px-3 py-1.5 text-[9px] uppercase tracking-[0.22em] text-[#5A6068]">
              The ask <span className="text-[#2E86F5]">›</span>
            </div>
            <h2 className="mb-5.5 font-heading text-[clamp(26px,3.4vw,42px)] font-normal leading-[1.16] tracking-[-0.045em]">
              <ScrambleText>৳16,00,000</ScrambleText>
              <br />
              <ScrambleText className="text-[#2E86F5]">FOR 20%</ScrambleText>
            </h2>
            <p className="mb-6.5 max-w-[440px] text-[#5A6068]">
              Post-money ৳80,00,000. Pre-money ৳64,00,000. That prices the
              round at 6.3× forward Year-1 revenue and under 1× Year-2
              revenue — the entry price is the argument.
            </p>
            <div className="flex flex-col gap-px border border-[rgba(11,12,13,0.1)] bg-[rgba(11,12,13,0.1)]">
              {tranches.map((t) => (
                <div key={t.label} className="flex justify-between bg-white px-5 py-4 text-xs">
                  <span className="text-[#5A6068]">{t.label}</span>
                  <span>{t.value}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 border border-[rgba(46,134,245,0.35)] bg-[rgba(46,134,245,0.06)] p-5">
              <div className="mb-2.5 text-[10px] uppercase tracking-[0.18em] text-[#2E86F5]">
                Tranche 2 gates on milestones, not the calendar
              </div>
              <div className="text-xs text-[#5A6068]">
                App v1 live · 5,000 registered users · 15 Collab Centres
                signed. Funds sit in a joint account requiring both the
                CEO&apos;s and the investor&apos;s signature to release.
              </div>
            </div>
          </div>
          <div>
            <div className="border border-[rgba(11,12,13,0.1)] bg-white">
              <div className="flex items-center justify-between border-b border-[rgba(11,12,13,0.1)] px-5.5 py-5">
                <div className="text-[10px] uppercase tracking-[0.18em] text-[#8A9099]">Cap table</div>
                <div className="flex gap-4.5 text-[9px] uppercase tracking-[0.14em] text-[#8A9099]">
                  <span>As proposed</span>
                  <span className="text-[#2E86F5]">Recommended</span>
                </div>
              </div>
              {capTable.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-[1fr_auto_auto] gap-5.5 border-b border-[rgba(11,12,13,0.08)] px-5.5 py-4 text-xs"
                >
                  <span>{row.label}</span>
                  <span className="w-11 text-right text-[#8A9099]">{row.proposed}</span>
                  <span className={`w-11 text-right ${row.highlight ? "text-[#2E86F5]" : ""}`}>
                    {row.recommended}
                  </span>
                </div>
              ))}
              <div className="bg-[#F7F8F9] px-5.5 py-4 text-[11px] text-[#5A6068]">
                Three unpaid co-leads and four unpaid interns are carrying
                this build. The pool is carved from the founder&apos;s stake
                before the round, which is standard, and it is the only
                currency available to keep that team in Year 2.
              </div>
            </div>
            <div className="mt-4 border border-[rgba(11,12,13,0.1)] bg-white p-5.5">
              <div className="mb-3.5 text-[10px] uppercase tracking-[0.18em] text-[#8A9099]">
                Use of funds · Year 1
              </div>
              <div className="flex h-3 overflow-hidden">
                {useOfFunds.map((f) => (
                  <div key={f.label} style={{ width: `${f.width}%`, background: f.color }} />
                ))}
              </div>
              <div className="mt-4 flex flex-col gap-2 text-[11px] text-[#5A6068]">
                {useOfFunds.map((f) => (
                  <div key={f.label} className="flex justify-between">
                    <span>{f.label}</span>
                    <span>{f.pct}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
