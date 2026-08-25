import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "Is Kandari-Lab the same thing as CJP?",
    a: "Kandari-Lab is the parent company. The Golden-Two-Hours framing, the AI orchestration and the AURA hardware are one body of work under one entity — they are not being run as two companies sharing the same models and devices.",
  },
  {
    q: "Why were the subscription prices changed?",
    a: "The original sheet charged more per month for a longer commitment, and set prices at ৳999–৳4,999 — 60–300% of what an urban household spends on all healthcare in a month. Gold is now ৳199 and Platinum ৳499, with annual commitment cheaper, not dearer.",
  },
  {
    q: "What does the ৳16 lakh actually buy?",
    a: "Twelve months of a locked ৳1,00,000–৳1,15,000 monthly cost base, ৳2,00,000 of one-time setup and Aura tooling, and the variable cost of running AI inference and payments — carrying the company to its first EBITDA-positive month in Month 10.",
  },
  {
    q: "Can the investor exit early?",
    a: "The first tranche funds Months 1–6. If milestones are missed the investor can stop at the halfway point rather than release the second tranche. All terms are executed on stamped paper, with funds in a joint account requiring both signatures.",
  },
  {
    q: "Who is already competing here?",
    a: "DocTime on teleconsult volume, Praava at the premium hybrid end, Arogga and MedEasy on pharmacy logistics, Tonic on telco-billed subscriptions. Of 113+ registered telemedicine startups in Bangladesh, only 8 are funded. The category is crowded and almost nobody has capital.",
  },
  {
    q: "Why sell hardware at 8% margin?",
    a: "৳2,500 is the price that gets Aura onto wrists in Bangladesh. It is an acquisition and data-capture instrument recovered over 7.7 months of the ৳299 care plan, and it is presented that way rather than as a profit line.",
  },
  {
    q: "What happens if growth comes in at the conservative case?",
    a: "Year-1 revenue lands at ৳4,79,847 with ৳2,57,053 of cash left at Month 12. The company survives the year but has to raise again by Month 10. That case assumes half the acquisition, 2% paid conversion and 60% of the Collab-Centre rollout.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="border-t border-[rgba(11,12,13,0.08)] px-4 py-24 sm:px-8">
      <div className="mx-auto grid max-w-[1280px] grid-cols-[repeat(auto-fit,minmax(300px,1fr))] items-start gap-x-16 gap-y-7">
        <div>
          <div className="mb-4.5 inline-flex items-center gap-2 border border-[rgba(11,12,13,0.14)] px-3 py-1.5 text-[9px] uppercase tracking-[0.22em] text-[#5A6068]">
            Kandari-Lab <span className="text-[#2E86F5]">›</span>
          </div>
          <h2 className="mb-4.5 font-heading text-[clamp(30px,4vw,52px)] font-normal tracking-[-0.05em]">
            FAQ
          </h2>
          <p className="mb-6 max-w-[320px] text-[#5A6068]">
            The questions a Bangladeshi investor asks in the first meeting,
            answered before the meeting.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#2E86F5] px-4.5 py-2.5 text-[11px] tracking-[0.1em] text-white"
          >
            Ask something else ↗
          </a>
        </div>
        <Accordion className="flex flex-col gap-2">
          {faqs.map((item, i) => (
            <AccordionItem
              key={item.q}
              value={`item-${i}`}
              className="border border-[rgba(11,12,13,0.12)] bg-white px-4.5"
            >
              <AccordionTrigger className="gap-3.5 py-4 text-xs hover:no-underline">
                <span className="flex items-center gap-3.5">
                  <span className="border border-[rgba(11,12,13,0.14)] px-1.5 py-0.5 text-[9px] text-[#8A9099]">
                    {i + 1}
                  </span>
                  {item.q}
                </span>
              </AccordionTrigger>
              <AccordionContent className="pb-4.5 pl-[calc(9px*4)] text-xs text-[#5A6068]">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
