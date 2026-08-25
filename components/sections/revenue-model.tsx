import { ScrambleText } from "@/components/scramble-text";

const tierRows = [
  { label: "AI symptom search", gold: "Capped", platinum: "Unlimited" },
  { label: "Lab report & prescription analysis", gold: "3 / month", platinum: "Unlimited" },
  { label: "Dedicated consultant & audio calls", gold: "—", platinum: "Included" },
  { label: "Care Circle profiles & record vault", gold: "30 MB", platinum: "Unmetered" },
  { label: "Priority ambulance dispatch", gold: "—", platinum: "Included" },
];

const commissionLines = [
  { label: "Doctor visit ৳350", value: "10% · ৳35" },
  { label: "Lab test", value: "10%" },
  { label: "E-shop order", value: "5%" },
  { label: "Ambulance ride", value: "10%" },
  { label: "Collab Centre basket", value: "10%" },
];

const auraLines = [
  { label: "Retail price", value: "৳2,500" },
  { label: "BOM & assembly", value: "৳2,300" },
  { label: "Product margin", value: "8%", accent: "#FF7A5A" },
  { label: "Care plan", value: "৳299/mo", accent: "#2E86F5" },
];

const unitEconLines = [
  { label: "Blended CAC", value: "৳29.25" },
  { label: "LTV, 25-month life", value: "৳169.62" },
  { label: "LTV : CAC", value: "5.8×", accent: "#2E86F5" },
  { label: "CAC payback", value: "4.3 months" },
];

export function RevenueModel() {
  return (
    <section
      id="model"
      className="relative overflow-hidden px-4 py-24 text-[#F2F3F5] sm:px-8"
      style={{ background: "#08090A" }}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, rgba(255,255,255,0.03) 0 1px, transparent 1px 88px)",
        }}
      />
      <div className="relative mx-auto max-w-[1280px]">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-8">
          <h2 className="font-heading text-[clamp(26px,3.4vw,42px)] font-normal leading-[1.16] tracking-[-0.045em]">
            <ScrambleText>REVENUE</ScrambleText>
            <br />
            <ScrambleText className="text-[#2E86F5]">MODEL</ScrambleText>
          </h2>
          <p className="max-w-[400px] text-xs text-[#9AA0A8]">
            Two subscription tiers, five commission lines, one hardware
            line. Every rate below is the founder&apos;s own, unchanged;
            only the subscription prices were repriced to what the market
            can pay.
          </p>
        </div>

        <div className="border border-white/12">
          <div className="flex flex-wrap">
            <div className="flex-[1_1_220px] border-r border-white/12 p-6">
              <div className="text-[10px] uppercase tracking-[0.2em] text-[#6E747C]">Tiering</div>
            </div>
            <div className="relative flex-[1_1_180px] border-r border-white/12 p-6">
              <div className="absolute -top-px left-6 bg-[#2E86F5] px-2 py-0.5 text-[9px] tracking-[0.14em] text-white">
                Volume tier
              </div>
              <div className="mt-3.5 font-heading text-2xl tracking-[-0.04em]">
                ৳199<span className="text-[11px] text-[#6E747C]">/mo</span>
              </div>
              <div className="mt-1.5 text-[11px] text-[#9AA0A8]">Gold · ৳149 annual-equivalent</div>
            </div>
            <div className="flex-[1_1_180px] p-6">
              <div className="mt-3.5 font-heading text-2xl tracking-[-0.04em]">
                ৳499<span className="text-[11px] text-[#6E747C]">/mo</span>
              </div>
              <div className="mt-1.5 text-[11px] text-[#9AA0A8]">Platinum · ৳399 annual-equivalent</div>
            </div>
          </div>
          {tierRows.map((row) => (
            <div key={row.label} className="flex flex-wrap border-t border-white/12">
              <div className="flex-[1_1_220px] border-r border-white/12 px-6 py-4 text-xs">
                {row.label}
              </div>
              <div className="flex-[1_1_140px] border-r border-white/12 px-6 py-4 text-[11px] tracking-[0.1em] text-[#9AA0A8]">
                {row.gold}
              </div>
              <div className="flex-[1_1_140px] px-6 py-4 text-[11px] tracking-[0.1em] text-[#2E86F5]">
                {row.platinum}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-4">
          <div className="border border-white/12 p-5.5">
            <div className="mb-3.5 text-[10px] uppercase tracking-[0.2em] text-[#6E747C]">
              Commission lines
            </div>
            <div className="flex flex-col gap-2.5 text-xs">
              {commissionLines.map((line) => (
                <div key={line.label} className="flex justify-between">
                  <span className="text-[#9AA0A8]">{line.label}</span>
                  <span>{line.value}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="border border-white/12 p-5.5">
            <div className="mb-3.5 text-[10px] uppercase tracking-[0.2em] text-[#6E747C]">
              Aura hardware
            </div>
            <div className="flex flex-col gap-2.5 text-xs">
              {auraLines.map((line) => (
                <div key={line.label} className="flex justify-between">
                  <span className="text-[#9AA0A8]">{line.label}</span>
                  <span style={line.accent ? { color: line.accent } : undefined}>{line.value}</span>
                </div>
              ))}
            </div>
            <p className="mt-3.5 text-[11px] text-[#6E747C]">
              Presented as subsidised acquisition recovered over 7.7 months
              of care plan — not as a product margin.
            </p>
          </div>
          <div className="border border-white/12 p-5.5">
            <div className="mb-3.5 text-[10px] uppercase tracking-[0.2em] text-[#6E747C]">
              Unit economics, base
            </div>
            <div className="flex flex-col gap-2.5 text-xs">
              {unitEconLines.map((line) => (
                <div key={line.label} className="flex justify-between">
                  <span className="text-[#9AA0A8]">{line.label}</span>
                  <span style={line.accent ? { color: line.accent } : undefined}>{line.value}</span>
                </div>
              ))}
            </div>
            <p className="mt-3.5 text-[11px] text-[#6E747C]">
              Fully loaded across paid digital and Collab-Centre counters,
              not marketing spend divided by signups.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
