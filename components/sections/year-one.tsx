import { ScrambleText } from "@/components/scramble-text";

const monthBars = [
  { m: "M1", h: 1, filled: false },
  { m: "M2", h: 1, filled: false },
  { m: "M3", h: 1, filled: false },
  { m: "M4", h: 1, filled: false },
  { m: "M5", h: 2, filled: false, dark: true },
  { m: "M6", h: 21, color: "rgba(46,134,245,0.35)" },
  { m: "M7", h: 35, color: "rgba(46,134,245,0.42)" },
  { m: "M8", h: 51, color: "rgba(46,134,245,0.5)" },
  { m: "M9", h: 82, color: "rgba(46,134,245,0.6)" },
  { m: "M10", h: 110, color: "#2E86F5" },
  { m: "M11", h: 141, color: "#2E86F5" },
  { m: "M12", h: 187, color: "#0B0C0D" },
];

const year1Stats = [
  { label: "Gross transaction value", value: "৳82,27,209" },
  { label: "Net revenue", value: "৳12,59,953" },
  { label: "Take rate on GTV", value: "15.3%" },
  { label: "Gross margin", value: "52.1%" },
  { label: "Cash left at M12", value: "৳7,36,109", accent: true },
];

const year23Stats = [
  { label: "Y2 net revenue", value: "৳1,08,12,803" },
  { label: "Y2 EBITDA", value: "৳23,85,218 · 22.1%" },
  { label: "Y3 net revenue", value: "৳2,81,13,289" },
  { label: "Y3 EBITDA", value: "৳45,66,099" },
];

const scenarios = [
  {
    label: "Conservative",
    value: "৳4,79,847",
    note: "15,000 registered users by M12. Tight — raise again by M10.",
    dark: false,
  },
  {
    label: "Base",
    value: "৳12,59,953",
    note: "30,000 registered, 12,000 MAU, 40 Collab Centres. Funded through Year 1.",
    dark: true,
  },
  {
    label: "Optimistic",
    value: "৳28,24,113",
    note: "51,000 registered users, Year-1 EBITDA positive on the year.",
    dark: false,
  },
];

export function YearOne() {
  return (
    <section className="px-4 py-24 sm:px-8">
      <div className="mx-auto max-w-[1280px]">
        <div className="mb-4.5 inline-flex items-center gap-2 border border-[rgba(11,12,13,0.14)] px-3 py-1.5 text-[9px] uppercase tracking-[0.22em] text-[#5A6068]">
          Year one, month by month <span className="text-[#2E86F5]">›</span>
        </div>
        <h2 className="mb-10 font-heading text-[clamp(26px,3.4vw,42px)] font-normal tracking-[-0.045em]">
          <ScrambleText>FROM ZERO TO</ScrambleText>{" "}
          <ScrambleText className="text-[#2E86F5]">SELF-FUNDING</ScrambleText>
        </h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(320px,1fr))] items-stretch gap-4">
          <div className="border border-[rgba(11,12,13,0.1)] bg-white px-7 py-6.5">
            <div className="flex justify-between text-[10px] uppercase tracking-[0.16em] text-[#8A9099]">
              <span>Net revenue, base case</span>
              <span>৳375,445 at M12</span>
            </div>
            <div className="mt-6.5 flex h-[210px] items-end gap-2.5">
              {monthBars.map((bar) => (
                <div key={bar.m} className="flex flex-1 flex-col items-center gap-2">
                  <div
                    className="w-full"
                    style={{
                      height: bar.h,
                      background: bar.color ?? (bar.dark ? "#0B0C0D" : "rgba(11,12,13,0.18)"),
                    }}
                  />
                  <span
                    className="text-[9px]"
                    style={{ color: bar.color === "#2E86F5" ? "#2E86F5" : bar.dark ? "#0B0C0D" : "#8A9099" }}
                  >
                    {bar.m}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-5.5 flex flex-wrap gap-5.5 border-t border-[rgba(11,12,13,0.1)] pt-4.5 text-[11px] text-[#5A6068]">
              <span><span className="text-[#0B0C0D]">M5</span> app v1 live</span>
              <span><span className="text-[#0B0C0D]">M6</span> first revenue &amp; tranche 2</span>
              <span><span className="text-[#2E86F5]">M10</span> EBITDA positive</span>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <div className="border border-[rgba(11,12,13,0.1)] bg-white px-6 py-5.5">
              <div className="mb-3.5 text-[10px] uppercase tracking-[0.18em] text-[#8A9099]">
                Year 1 · base case
              </div>
              <div className="flex flex-col gap-2.5 text-xs">
                {year1Stats.map((s) => (
                  <div key={s.label} className="flex justify-between">
                    <span className="text-[#5A6068]">{s.label}</span>
                    <span className={s.accent ? "text-[#2E86F5]" : undefined}>{s.value}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex-1 border border-[rgba(11,12,13,0.1)] bg-white px-6 py-5.5">
              <div className="mb-3.5 text-[10px] uppercase tracking-[0.18em] text-[#8A9099]">
                Years 2 &amp; 3
              </div>
              <div className="flex flex-col gap-2.5 text-xs">
                {year23Stats.map((s) => (
                  <div key={s.label} className="flex justify-between">
                    <span className="text-[#5A6068]">{s.label}</span>
                    <span>{s.value}</span>
                  </div>
                ))}
              </div>
              <p className="mt-3.5 text-[11px] text-[#8A9099]">
                Years 2 and 3 assume a second raise. The ৳16 lakh funds Year
                1 only — to the point where the company can raise on
                evidence instead of a deck.
              </p>
            </div>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-4">
          {scenarios.map((s) => (
            <div
              key={s.label}
              className={`px-6 py-5.5 ${
                s.dark
                  ? "border border-[#0B0C0D] bg-[#0B0C0D] text-[#F2F3F5]"
                  : "border border-[rgba(11,12,13,0.1)] bg-white"
              }`}
            >
              <div
                className={`text-[10px] uppercase tracking-[0.18em] ${s.dark ? "text-[#2E86F5]" : "text-[#8A9099]"}`}
              >
                {s.label}
              </div>
              <div className="my-2.5 font-heading text-[22px] tracking-[-0.04em]">{s.value}</div>
              <div className={`text-[11px] ${s.dark ? "text-[#9AA0A8]" : "text-[#5A6068]"}`}>
                {s.note}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
