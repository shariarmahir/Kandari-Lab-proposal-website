export function MissionQuote() {
  return (
    <section className="px-4 py-[110px] sm:px-8">
      <div className="relative mx-auto max-w-[820px] px-10 py-13 text-center">
        <div className="absolute left-0 top-0 h-5 w-5 border-l border-t border-[rgba(11,12,13,0.3)]" />
        <div className="absolute right-0 top-0 h-5 w-5 border-r border-t border-[rgba(11,12,13,0.3)]" />
        <div className="absolute bottom-0 left-0 h-5 w-5 border-b border-l border-[rgba(11,12,13,0.3)]" />
        <div className="absolute bottom-0 right-0 h-5 w-5 border-b border-r border-[rgba(11,12,13,0.3)]" />
        <div className="mx-auto mb-6.5 flex h-5 w-5 items-center justify-center border border-[rgba(11,12,13,0.2)] text-[9px] text-[#2E86F5]">
          ●
        </div>
        <p className="font-heading text-[clamp(15px,1.8vw,21px)] font-light leading-[1.62] tracking-[-0.02em] text-[#5A6068]">
          In every critical event there is a window we call the{" "}
          <span className="text-[#0B0C0D]">Golden Two Hours</span> — the
          period in which primary response still changes the outcome.
          Bangladesh loses lives inside that window for reasons that are
          logistical, not medical: cost, distance, and the absence of early
          detection. <span className="text-[#0B0C0D]">Kandari-Lab exists to close that window</span>,
          with software and hardware built here, for here.
        </p>
        <div className="mt-7.5 text-[10px] uppercase tracking-[0.2em] text-[#8A9099]">
          Mahir Shariar Mahin · Founder &amp; CEO
        </div>
      </div>
    </section>
  );
}
