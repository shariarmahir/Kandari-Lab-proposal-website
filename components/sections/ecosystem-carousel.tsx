"use client";

import { useRef } from "react";
import { ScrambleText } from "@/components/scramble-text";

const cards = [
  {
    n: "01",
    title: "Shukh",
    body: "The patient super-app. Care Circle profiles for wife, baby and parents, hospital directory, blood network, report vault and a recovery tracker. ~70% built today.",
    tag: "app screen",
    dark: false,
  },
  {
    n: "02",
    title: "JotnoAI",
    body: "RAG medical assistant plus trained CNN classifiers for reports and images, and a four-level prescription risk engine: Safe, Minor, Major, Critical. Both models exist.",
    tag: "risk output",
    dark: false,
  },
  {
    n: "03",
    title: "Aura wearable",
    body: "ECG, PPG for SpO₂ and heart rate, skin temperature and EDA, resolved into a daily stress and energy score that streams into Shukh. Working prototype; ৳2,500 retail.",
    tag: "device shot",
    dark: false,
  },
  {
    n: "04",
    title: "Collab Centres",
    body: "Partner medical shops running Shukh at the counter with a clinic-grade AURA unit. Our distribution, our cheapest acquisition channel, and 10% of every routed basket.",
    tag: "counter photo",
    dark: false,
  },
  {
    n: "05",
    title: "Matir-Bank",
    body: "2% cashback held as non-withdrawable in-app credit. Scoped deliberately below Bangladesh Bank PSP territory until a licence path is chosen.",
    tag: "wallet screen",
    dark: false,
  },
  {
    n: "06",
    title: "The data layer",
    body: "Every consultation, report, vital and route is a longitudinal record on a population that currently has none. The app is the product; the record is the moat.",
    tag: "data diagram",
    dark: true,
  },
];

export function EcosystemCarousel() {
  const scrollerRef = useRef<HTMLDivElement>(null);

  const nudge = (dx: number) => {
    scrollerRef.current?.scrollBy({ left: dx, behavior: "smooth" });
  };

  return (
    <section id="ecosystem" className="pb-[110px]">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <div className="mb-8.5 flex flex-wrap items-end justify-between gap-8">
          <div>
            <div className="mb-4.5 inline-flex items-center gap-2 border border-[rgba(11,12,13,0.14)] px-3 py-1.5 text-[9px] uppercase tracking-[0.22em] text-[#5A6068]">
              Product ecosystem <span className="text-[#2E86F5]">›</span>
            </div>
            <h2 className="font-heading text-[clamp(26px,3.4vw,42px)] font-normal tracking-[-0.045em]">
              <ScrambleText>FOUR PARTS,</ScrambleText>{" "}
              <ScrambleText className="text-[#2E86F5]">ONE LOOP</ScrambleText>
            </h2>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => nudge(-320)}
              aria-label="Scroll left"
              className="flex h-9 w-9 items-center justify-center border border-[rgba(11,12,13,0.2)] text-xs text-[#0B0C0D]"
            >
              ‹
            </button>
            <button
              onClick={() => nudge(320)}
              aria-label="Scroll right"
              className="flex h-9 w-9 items-center justify-center border border-[rgba(11,12,13,0.2)] text-xs text-[#0B0C0D]"
            >
              ›
            </button>
          </div>
        </div>
      </div>
      <div
        ref={scrollerRef}
        data-scroller
        className="mx-auto flex max-w-[1280px] gap-4 overflow-x-auto px-4 pb-2 pt-0.5 [scroll-snap-type:x_mandatory] sm:px-8"
      >
        {cards.map((card) => (
          <article
            key={card.n}
            className={`flex min-h-[340px] w-[300px] flex-shrink-0 flex-col border p-5.5 [scroll-snap-align:start] ${
              card.dark
                ? "border-[#0B0C0D] bg-[#0B0C0D] text-[#F2F3F5]"
                : "border-[rgba(11,12,13,0.1)] bg-white"
            }`}
          >
            <div className="text-[9px] tracking-[0.2em] text-[#2E86F5]">{card.n}</div>
            <h3 className="my-3 font-heading text-base font-normal tracking-[-0.03em]">
              {card.title}
            </h3>
            <p className={`text-xs ${card.dark ? "text-[#9AA0A8]" : "text-[#5A6068]"}`}>
              {card.body}
            </p>
            <div
              className={`mt-auto flex h-[112px] items-center justify-center border text-[9px] uppercase tracking-[0.16em] ${
                card.dark
                  ? "border-white/14 text-[#6E747C]"
                  : "border-[rgba(11,12,13,0.1)] text-[#8A9099]"
              }`}
              style={{
                backgroundImage: `repeating-linear-gradient(135deg, rgba(46,134,245,${card.dark ? 0.22 : 0.1}) 0 6px, transparent 6px 12px)`,
              }}
            >
              {card.tag}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
