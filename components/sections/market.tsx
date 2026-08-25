import { ScrambleText } from "@/components/scramble-text";

export function Market() {
  return (
    <section id="market" className="border-t border-[rgba(11,12,13,0.08)] px-4 py-24 sm:px-8">
      <div className="mx-auto max-w-[1280px]">
        <div className="mb-4.5 inline-flex items-center gap-2 border border-[rgba(11,12,13,0.14)] px-3 py-1.5 text-[9px] uppercase tracking-[0.22em] text-[#5A6068]">
          Market, bottom-up <span className="text-[#2E86F5]">›</span>
        </div>
        <h2 className="mb-10 max-w-[760px] font-heading text-[clamp(26px,3.4vw,42px)] font-normal tracking-[-0.045em]">
          <ScrambleText>NO TOP-DOWN</ScrambleText>{" "}
          <ScrambleText className="text-[#2E86F5]">PERCENTAGES</ScrambleText>
        </h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] items-start gap-x-10 gap-y-8">
          <div className="border border-[rgba(11,12,13,0.1)] bg-white">
            <div className="flex items-center justify-between border-b border-[rgba(11,12,13,0.1)] px-5.5 py-4.5">
              <div>
                <div className="text-[10px] uppercase tracking-[0.18em] text-[#8A9099]">TAM</div>
                <div className="mt-1 text-xs text-[#5A6068]">Consolidated Bangladesh healthtech</div>
              </div>
              <div className="font-heading text-[22px] tracking-[-0.04em]">৳9,000cr</div>
            </div>
            <div className="h-2 w-full bg-[#2E86F5]" />
            <div className="flex items-center justify-between border-b border-[rgba(11,12,13,0.1)] px-5.5 py-4.5">
              <div>
                <div className="text-[10px] uppercase tracking-[0.18em] text-[#8A9099]">SAM · 28%</div>
                <div className="mt-1 text-xs text-[#5A6068]">Teleconsult + lab + pharmacy + ambulance</div>
              </div>
              <div className="font-heading text-[22px] tracking-[-0.04em]">৳2,520cr</div>
            </div>
            <div className="h-2 bg-[#2E86F5]" style={{ width: "28%" }} />
            <div className="flex items-center justify-between border-b border-[rgba(11,12,13,0.1)] px-5.5 py-4.5">
              <div>
                <div className="text-[10px] uppercase tracking-[0.18em] text-[#8A9099]">SOM · 35% of SAM</div>
                <div className="mt-1 text-xs text-[#5A6068]">Dhaka plus seven divisional cities</div>
              </div>
              <div className="font-heading text-[22px] tracking-[-0.04em]">৳882cr</div>
            </div>
            <div className="h-2 bg-[#2E86F5]" style={{ width: "10%" }} />
            <div className="bg-[#F7F8F9] px-5.5 py-4.5 text-xs text-[#5A6068]">
              Year-1 revenue is <span className="text-[#0B0C0D]">0.014% of SOM</span>. The
              plan does not require beating DocTime, Shukhee or Praava. It
              requires taking a rounding error off the edge of the market.
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <div className="flex items-baseline justify-between gap-4 border border-[rgba(11,12,13,0.1)] bg-white px-5 py-4.5">
              <span className="text-xs text-[#5A6068]">Out-of-pocket share of health spend</span>
              <span className="font-heading text-xl tracking-[-0.04em]">73%</span>
            </div>
            <div className="flex items-baseline justify-between gap-4 border border-[rgba(11,12,13,0.1)] bg-white px-5 py-4.5">
              <span className="text-xs text-[#5A6068]">Unique internet users</span>
              <span className="font-heading text-xl tracking-[-0.04em]">6.8cr</span>
            </div>
            <div className="flex items-baseline justify-between gap-4 border border-[rgba(11,12,13,0.1)] bg-white px-5 py-4.5">
              <span className="text-xs text-[#5A6068]">Urban household monthly health spend</span>
              <span className="font-heading text-xl tracking-[-0.04em]">৳1,605</span>
            </div>
            <div className="border border-[rgba(11,12,13,0.1)] bg-[#0B0C0D] p-5 text-[#F2F3F5]">
              <div className="mb-2.5 text-[10px] uppercase tracking-[0.18em] text-[#2E86F5]">
                Why pricing was corrected
              </div>
              <p className="text-xs text-[#9AA0A8]">
                ৳1,605 is the whole monthly health budget of an urban
                household. Subscriptions are priced under it — Gold ৳199,
                Platinum ৳499 — not above it.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
