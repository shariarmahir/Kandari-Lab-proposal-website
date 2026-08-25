"use client";

import { Preloader } from "@/components/preloader";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Hero } from "@/components/sections/hero";
import { MissionQuote } from "@/components/sections/mission-quote";
import { EcosystemCarousel } from "@/components/sections/ecosystem-carousel";
import { Market } from "@/components/sections/market";
import { RevenueModel } from "@/components/sections/revenue-model";
import { YearOne } from "@/components/sections/year-one";
import { TheAsk } from "@/components/sections/the-ask";
import { Risks } from "@/components/sections/risks";
import { Team } from "@/components/sections/team";
import { Faq } from "@/components/sections/faq";
import { ContactCta } from "@/components/sections/contact-cta";

export default function Home() {
  return (
    <div className="relative overflow-x-hidden bg-[#F2F3F5] text-[#0B0C0D]">
      <Preloader />
      <SiteHeader />
      <main>
        <Hero />
        <MissionQuote />
        <EcosystemCarousel />
        <Market />
        <RevenueModel />
        <YearOne />
        <TheAsk />
        <Risks />
        <Team />
        <Faq />
        <ContactCta />
      </main>
      <SiteFooter />
    </div>
  );
}
