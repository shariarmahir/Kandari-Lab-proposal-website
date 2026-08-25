import { ScrambleText } from "@/components/scramble-text";

const risks = [
  {
    tag: "R1 · Brand",
    title: "Name collision with Shukhee",
    body: "Grameen Digital Healthcare runs Shukhee in the same country and category. Rename before a single taka of marketing is spent; renaming after 30,000 installs costs the user base.",
  },
  {
    tag: "R2 · Regulatory",
    title: "Aura is a medical device",
    body: "ECG and SpO₂ claims tied to clinical risk scoring put Aura in DGDA Class B/C territory: four to six months plus ISO 13485 groundwork. Budgeted into Year 3, not Year 1.",
  },
  {
    tag: "R3 · Data access",
    title: "NID verification needs NIRW",
    body: "Donor, doctor, midwife and ambulance verification all depend on a bilateral data-sharing agreement. Until it exists, verification runs on documents plus manual review.",
  },
  {
    tag: "R4 · Fintech",
    title: "The wallet is regulated if it moves",
    body: "Gifting or withdrawing cashback makes Matir-Bank e-money requiring a PSP licence. V1 ships it as non-transferable in-app credit only.",
  },
  {
    tag: "R5 · Technical",
    title: "Non-invasive glucose is unsolved",
    body: "Nobody has shipped it at this price point anywhere. Removed from the Aura v1 spec and labelled R&D, so no claim in this deck depends on it.",
  },
  {
    tag: "R6 · Growth",
    title: "The acquisition plan is a stretch",
    body: "৳15,000 a month buys about 1,250 installs. The Month-12 curve needs 4,750 more from Collab Centres and referral — roughly 119 signups per centre. Pilot it before committing.",
  },
];

export function Risks() {
  return (
    <section className="border-t border-[rgba(11,12,13,0.08)] px-4 py-24 sm:px-8">
      <div className="mx-auto max-w-[1280px]">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-8">
          <h2 className="font-heading text-[clamp(26px,3.4vw,42px)] font-normal tracking-[-0.045em]">
            <ScrambleText>WHAT COULD</ScrambleText>{" "}
            <ScrambleText className="text-[#2E86F5]">GO WRONG</ScrambleText>
          </h2>
          <p className="max-w-[400px] text-xs text-[#5A6068]">
            Stated before an investor has to find them. Each one has a
            decision attached, not a reassurance.
          </p>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-4">
          {risks.map((risk) => (
            <div key={risk.tag} className="border border-[rgba(11,12,13,0.1)] bg-white p-5.5">
              <div className="text-[9px] tracking-[0.2em] text-[#2E86F5]">{risk.tag}</div>
              <h3 className="my-3 font-heading text-sm font-normal tracking-[-0.03em]">
                {risk.title}
              </h3>
              <p className="text-xs text-[#5A6068]">{risk.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
