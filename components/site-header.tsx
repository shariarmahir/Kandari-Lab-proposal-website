export function SiteHeader() {
  const navLinks = [
    { href: "#ecosystem", label: "Ecosystem" },
    { href: "#market", label: "Market" },
    { href: "#model", label: "Model" },
    { href: "#ask", label: "The Ask" },
    { href: "#team", label: "Team" },
    { href: "#faq", label: "FAQ ↗" },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[rgba(11,12,13,0.07)] bg-[rgba(242,243,245,0.82)] backdrop-blur-md">
      <div className="mx-auto flex min-h-[62px] max-w-[1280px] flex-wrap items-center justify-between gap-x-6 gap-y-2.5 px-4 py-2.5 sm:px-8">
        <a href="#top" className="flex items-center gap-2.5 text-[#0B0C0D]">
          <span className="flex h-[22px] w-[22px] items-center justify-center border border-[#0B0C0D] text-[9px] font-semibold">
            K
          </span>
          <span className="text-[10px] uppercase leading-[1.15] tracking-[0.2em]">
            Kandari-Lab
          </span>
        </a>
        <nav className="flex flex-wrap items-center gap-x-[22px] gap-y-2 text-[11px] tracking-[0.1em]">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="text-[#0B0C0D]">
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex flex-wrap items-center gap-x-3.5 gap-y-3">
          <a
            href="#ask"
            className="flex items-center gap-1.5 text-[11px] tracking-[0.1em] text-[#0B0C0D]"
          >
            <span className="h-1.5 w-1.5 animate-[km-pulse_2.4s_infinite] rounded-full bg-[#2E86F5]" />
            Data room ↗
          </a>
          <a
            href="#contact"
            className="rounded-full bg-[#2E86F5] px-4 py-2 text-[11px] tracking-[0.08em] text-white"
          >
            Request deck
          </a>
        </div>
      </div>
    </header>
  );
}
