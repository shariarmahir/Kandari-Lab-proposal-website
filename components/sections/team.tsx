import { ScrambleText } from "@/components/scramble-text";

const teammates = [
  { name: "Luban", role: "IoT & Robotics · EEE" },
  { name: "Shabbin", role: "AI / ML Engineer · CSE" },
  { name: "Nabeel", role: "Ops & intern lead · EEE" },
];

const interns = ["Mehek · EEE", "Istiake · EEE", "Maria · EEE", "Fahad · CSE"];

const stripeBg = {
  backgroundImage:
    "repeating-linear-gradient(135deg, rgba(11,12,13,0.06) 0 6px, transparent 6px 12px)",
};

export function Team() {
  return (
    <section id="team" className="border-t border-[rgba(11,12,13,0.08)] px-4 py-24 sm:px-8">
      <div className="mx-auto max-w-[1180px]">
        <div className="mb-11 text-center">
          <div className="mb-4.5 inline-flex items-center gap-2 border border-[rgba(11,12,13,0.14)] px-3 py-1.5 text-[9px] uppercase tracking-[0.22em] text-[#5A6068]">
            Team <span className="text-[#2E86F5]">›</span>
          </div>
          <h2 className="font-heading text-[clamp(26px,3.6vw,44px)] font-normal tracking-[-0.045em]">
            <ScrambleText>THE</ScrambleText>{" "}
            <ScrambleText className="text-[#2E86F5]">KANDARI</ScrambleText>{" "}
            <ScrambleText>LAB</ScrambleText>
          </h2>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(170px,1fr))] gap-3.5">
          <div className="aspect-square border border-[rgba(11,12,13,0.08)] bg-[#EDEEF0]" />
          <div
            className="row-span-2 flex min-h-[280px] min-w-0 flex-col justify-end border border-[rgba(11,12,13,0.1)] p-4"
            style={stripeBg}
          >
            <div className="mb-auto text-[9px] uppercase tracking-[0.16em] text-[#8A9099]">portrait</div>
            <div className="font-heading text-[13px] tracking-[-0.02em]">Mahir Shariar Mahin</div>
            <div className="mt-1 text-[10px] uppercase tracking-[0.14em] text-[#2E86F5]">
              Founder &amp; CEO
            </div>
          </div>
          {teammates.slice(0, 1).map((t) => (
            <div
              key={t.name}
              className="flex aspect-square flex-col justify-end border border-[rgba(11,12,13,0.1)] p-4"
              style={stripeBg}
            >
              <div className="mb-auto text-[9px] uppercase tracking-[0.16em] text-[#8A9099]">portrait</div>
              <div className="font-heading text-xs tracking-[-0.02em]">{t.name}</div>
              <div className="mt-1 text-[10px] text-[#5A6068]">{t.role}</div>
            </div>
          ))}
          <div className="flex aspect-square flex-col items-center justify-center gap-2 border border-[rgba(11,12,13,0.1)] bg-white">
            <span className="flex h-[22px] w-[22px] items-center justify-center border border-[#0B0C0D] text-[9px] font-semibold">
              K
            </span>
            <span className="text-[9px] uppercase tracking-[0.2em] text-[#8A9099]">Kandari-Lab</span>
          </div>
          {teammates.slice(1, 3).map((t) => (
            <div
              key={t.name}
              className="flex aspect-square flex-col justify-end border border-[rgba(11,12,13,0.1)] p-4"
              style={stripeBg}
            >
              <div className="mb-auto text-[9px] uppercase tracking-[0.16em] text-[#8A9099]">portrait</div>
              <div className="font-heading text-xs tracking-[-0.02em]">{t.name}</div>
              <div className="mt-1 text-[10px] text-[#5A6068]">{t.role}</div>
            </div>
          ))}
          <div className="aspect-square border border-[rgba(11,12,13,0.08)] bg-[#EDEEF0]" />
          <div className="col-span-2 flex min-w-0 flex-col justify-between border border-[rgba(11,12,13,0.1)] bg-[#0B0C0D] p-5 text-[#F2F3F5]">
            <div className="text-[9px] uppercase tracking-[0.2em] text-[#2E86F5]">Intern bench · unpaid</div>
            <div className="mt-5 grid grid-cols-2 gap-2 text-[11px]">
              {interns.map((i) => (
                <span key={i}>{i}</span>
              ))}
            </div>
            <p className="mt-4.5 text-[11px] text-[#9AA0A8]">
              R&amp;D, IoT, circuit and IC design, and office management. The
              ESOP pool exists for them.
            </p>
          </div>
          <div className="aspect-square border border-[rgba(11,12,13,0.08)] bg-[#EDEEF0]" />
        </div>
        <p className="mx-auto mt-10 max-w-[520px] text-center text-xs text-[#5A6068]">
          Four engineers and four interns have carried this to a 70% built
          app, a trained CNN model, a working RAG agent and a functioning
          Aura prototype — on no outside capital.
        </p>
      </div>
    </section>
  );
}
