import { DotFieldCanvas } from "@/components/dot-field-canvas";
import { ScrambleText } from "@/components/scramble-text";

const stats = [
  { value: "৳16L", label: "Raising for 20% equity" },
  { value: "70%", label: "App already built" },
  { value: "M10", label: "First EBITDA-positive month" },
  { value: "5.8×", label: "LTV to CAC, base case" },
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-4 pb-24 pt-[120px] sm:px-8">
      <DotFieldCanvas />
      <div className="pointer-events-none absolute inset-y-6 left-8 right-8 border-x border-[rgba(11,12,13,0.06)]" />
      <div className="relative mx-auto max-w-[1000px] text-center">
        <div className="inline-flex items-center gap-2.5 border border-[rgba(11,12,13,0.14)] bg-white/70 px-3.5 py-1.5 text-[9px] uppercase tracking-[0.24em] text-[#5A6068]">
          Seed round · Bangladesh healthtech <span className="text-[#2E86F5]">›</span>
        </div>
        <h1 className="mx-auto mt-7 font-heading text-[clamp(30px,4.6vw,60px)] font-normal leading-[1.14] tracking-[-0.045em] text-balance">
          <ScrambleText>WE ARE BUILDING THE</ScrambleText>
          <br />
          <ScrambleText className="text-[#2E86F5]">HEALTH INFRASTRUCTURE</ScrambleText>
          <br />
          <ScrambleText>OF BANGLADESH</ScrambleText>
        </h1>
        <p className="mx-auto mt-6.5 max-w-[520px] text-[13px] text-[#5A6068]">
          One super-app, one AI diagnostic layer and one wearable, aimed at
          the single window where a preventable death is still preventable.
          73% of Bangladeshi health spending is already out of pocket — the
          market does not need to be created, only reached.
        </p>
        <div className="mt-8.5 flex flex-wrap justify-center gap-3">
          <a
            href="#ask"
            className="rounded-full bg-[#2E86F5] px-5.5 py-3 text-[11px] tracking-[0.1em] text-white"
          >
            Review the ৳16L ask ↗
          </a>
          <a
            href="#ecosystem"
            className="rounded-full border border-[rgba(11,12,13,0.2)] px-5.5 py-3 text-[11px] tracking-[0.1em] text-[#0B0C0D]"
          >
            See the product
          </a>
        </div>
      </div>
      <div className="relative mx-auto mt-[76px] grid max-w-[1180px] grid-cols-[repeat(auto-fit,minmax(170px,1fr))] border border-[rgba(11,12,13,0.1)] bg-white/62">
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            className={`px-6 py-5.5 ${i < stats.length - 1 ? "border-r border-[rgba(11,12,13,0.1)]" : ""}`}
          >
            <div className="font-heading text-[26px] tracking-[-0.04em]">{stat.value}</div>
            <div className="mt-1.5 text-[10px] uppercase tracking-[0.14em] text-[#8A9099]">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
