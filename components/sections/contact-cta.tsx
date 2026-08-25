import { WaveGridBackground } from "@/components/ui/wave-grid-background";
import { ScrambleText } from "@/components/scramble-text";

export function ContactCta() {
  return (
    <section id="contact" className="px-4 pb-8 sm:px-8">
      <div className="relative mx-auto max-w-[1280px] overflow-hidden bg-[#08090A] py-22 text-center text-[#F2F3F5]">
        <WaveGridBackground
          colorBase="#08090A"
          colorHigh="#2E86F5"
          className="absolute inset-0"
        />
        <div className="relative px-4 sm:px-8">
          <div className="mx-auto mb-6 flex h-6.5 w-6.5 items-center justify-center border border-white/20 text-[10px] font-semibold">
            K
          </div>
          <h2 className="font-heading text-[clamp(24px,3.2vw,40px)] font-normal leading-[1.18] tracking-[-0.045em]">
            <ScrambleText>BACK THE PEOPLE</ScrambleText>
            <br />
            <ScrambleText>SOLVING IT THEMSELVES</ScrambleText>
          </h2>
          <p className="mx-auto mt-5 max-w-[440px] text-xs text-[#9AA0A8]">
            Full financial model, corrections log and product walkthrough
            available on request. First tranche closes on signature.
          </p>
          <div className="mt-7.5 flex flex-wrap justify-center gap-2.5">
            <a
              href="mailto:mahir@kandari-lab.com"
              className="rounded-full bg-[#2E86F5] px-5.5 py-3 text-[11px] tracking-[0.1em] text-white"
            >
              Request the data room ↗
            </a>
            <a
              href="#model"
              className="rounded-full border border-white/22 px-5.5 py-3 text-[11px] tracking-[0.1em] text-[#F2F3F5]"
            >
              Re-read the model
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
