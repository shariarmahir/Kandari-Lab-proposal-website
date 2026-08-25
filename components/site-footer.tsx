export function SiteFooter() {
  return (
    <footer className="border-t border-[rgba(11,12,13,0.08)] px-4 py-11 sm:px-8">
      <div className="mx-auto grid max-w-[1280px] grid-cols-[repeat(auto-fit,minmax(150px,1fr))] items-start gap-x-10 gap-y-7">
        <div>
          <div className="mb-3.5 flex items-center gap-2.5">
            <span className="flex h-[22px] w-[22px] items-center justify-center border border-[#0B0C0D] text-[9px] font-semibold">
              K
            </span>
            <span className="text-[10px] uppercase leading-[1.15] tracking-[0.2em]">
              Kandari-Lab
            </span>
          </div>
          <p className="max-w-[260px] text-[11px] text-[#8A9099]">
            Semiconductor, IoT and applied AI, built in Bangladesh for
            Bangladeshi problems.
          </p>
        </div>
        <div>
          <div className="mb-3 text-[9px] uppercase tracking-[0.2em] text-[#8A9099]">
            Proposal /
          </div>
          <div className="flex flex-col gap-1.5 text-[11px]">
            <a href="#ecosystem" className="text-[#0B0C0D]">
              Ecosystem
            </a>
            <a href="#market" className="text-[#0B0C0D]">
              Market sizing
            </a>
            <a href="#model" className="text-[#0B0C0D]">
              Revenue model
            </a>
            <a href="#ask" className="text-[#0B0C0D]">
              The ask
            </a>
          </div>
        </div>
        <div>
          <div className="mb-3 text-[9px] uppercase tracking-[0.2em] text-[#8A9099]">
            Company /
          </div>
          <div className="flex flex-col gap-1.5 text-[11px]">
            <a href="#team" className="text-[#0B0C0D]">
              Team
            </a>
            <a href="#faq" className="text-[#0B0C0D]">
              FAQ
            </a>
            <a href="#contact" className="text-[#0B0C0D]">
              Data room
            </a>
          </div>
        </div>
        <a href="#top" className="text-[10px] uppercase tracking-[0.16em] text-[#0B0C0D]">
          Top of page ↑
        </a>
      </div>
      <div className="mx-auto mt-8 flex max-w-[1280px] flex-wrap justify-between gap-6 border-t border-[rgba(11,12,13,0.08)] pt-4.5 text-[10px] tracking-[0.1em] text-[#8A9099]">
        <span>Confidential — for prospective investors only</span>
        <span>© 2026 Kandari-Lab. Figures per financial model, August 2026.</span>
      </div>
    </footer>
  );
}
