"use client";

import * as React from "react";
import {
  Baby,
  BrainCircuit,
  CheckCircle2,
  Droplets,
  HeartCrack,
  Hospital,
  ImageIcon,
  MessageSquareText,
  Pill,
  ScanSearch,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Wallet,
  Watch,
} from "lucide-react";
import { HeartBackground } from "@/components/proposal/heart-background";
import { ProposalNav } from "@/components/proposal/proposal-nav";
import { TeamBrainCanvas } from "@/components/proposal/team-brain-canvas";
import { Counter, useScrollReveal } from "@/components/proposal/reveal";
import {
  BdEconChart,
  BdHealthSpendChart,
  BreakdownChart,
  CashflowChart,
  RevenueChart,
  SelfGrowthChart,
} from "@/components/proposal/charts";

/** The hairline gradient rule repeated between sections. */
function Divider({ accent = "rgba(0,212,170,0.15)" }: { accent?: string }) {
  return (
    <div
      className="h-px max-w-5xl mx-auto"
      style={{
        background: `linear-gradient(90deg,transparent,rgba(255,255,255,0.08) 30%,${accent} 50%,rgba(255,255,255,0.08) 70%,transparent)`,
      }}
    />
  );
}

export default function Home() {
  useScrollReveal();

  return (
    <div className="proposal-scope">
      <ProposalNav />

      <main className="relative z-10">
        {/*
          HERO — 16:6 letterbox. Expressed as a min-height (37.5vw = 6/16) plus
          vertical padding rather than `aspect-[16/6]`, so a narrow viewport
          grows the box instead of clipping the title and stat cards.
        */}
        <section className="min-h-[100svh] md:min-h-[37.5vw] flex items-center justify-center relative overflow-hidden">
          <HeartBackground />
          <div className="noise-overlay" />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at 30% 20%,rgba(0,212,170,0.08) 0%,transparent 50%),radial-gradient(ellipse at 70% 80%,rgba(14,165,233,0.06) 0%,transparent 50%)",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#050505] z-10" />
          <div className="max-w-7xl mx-auto px-5 sm:px-6 text-center relative z-20 pt-28 pb-12 sm:pt-24 sm:pb-0">
            <div className="animate-in">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-8 text-[11px] text-neutral-400 uppercase tracking-[0.15em]">
                <span className="w-2 h-2 rounded-full bg-kaccent animate-pulse" />
                Confidential Investor Proposal — 2025
              </div>
            </div>
            <h1 className="font-bricolage text-[clamp(2.75rem,12vw,4rem)] sm:text-7xl lg:text-[8rem] xl:text-[9rem] font-bold tracking-tight leading-[1.05] sm:leading-[0.9] lg:leading-[0.85] pb-1 animate-in delay-200">
              <span className="text-white">Kandari</span>
              <span className="gradient-text">-Lab</span>
            </h1>
            <p className="font-bricolage text-2xl sm:text-3xl text-neutral-500 mt-3 animate-in delay-300">
              কাণ্ডারী-ল্যাব
            </p>
            <p className="mt-6 text-lg sm:text-xl text-neutral-400 max-w-3xl mx-auto leading-relaxed animate-in delay-400">
              Bangladesh&apos;s <span className="kw kw-box-green">FIRST</span> AI-powered healthtech
              super-app + wearable medical hardware — engineered to{" "}
              <span className="kw kw-box-gold">SAVE LIVES</span> in the{" "}
              <span className="kw kw-box-red">Golden Two Hours</span> and{" "}
              <span className="kw kw-box-blue">OWN THE DATA</span>.
            </p>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-10 max-w-4xl mx-auto animate-in delay-700">
              <div className="glass rounded-2xl p-5">
                <Counter
                  target={90000}
                  suffix="Cr"
                  className="text-3xl lg:text-4xl font-light font-bricolage text-white"
                />
                <div className="text-[10px] text-neutral-500 mt-1 uppercase tracking-wider">
                  TAM (BDT)
                </div>
              </div>
              <div className="glass rounded-2xl p-5">
                <Counter
                  target={401.86}
                  suffix="L"
                  decimal={2}
                  className="text-3xl lg:text-4xl font-light font-bricolage gradient-text"
                />
                <div className="text-[10px] text-neutral-500 mt-1 uppercase tracking-wider">
                  3-Year Revenue
                </div>
              </div>
              <div className="glass rounded-2xl p-5">
                <Counter
                  target={16}
                  suffix="L"
                  className="text-3xl lg:text-4xl font-light font-bricolage gradient-gold"
                />
                <div className="text-[10px] text-neutral-500 mt-1 uppercase tracking-wider">
                  Investment Ask
                </div>
              </div>
              <div className="glass rounded-2xl p-5">
                <Counter
                  target={20}
                  suffix="%"
                  className="text-3xl lg:text-4xl font-light font-bricolage text-white"
                />
                <div className="text-[10px] text-neutral-500 mt-1 uppercase tracking-wider">
                  Equity Offered
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* HERO CTA — lifted out of the hero so the 16:6 frame stays clean. */}
        <section className="px-5 sm:px-6 pt-10 pb-16 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-24">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-4">
            <a
              href="#invest"
              className="px-8 py-3.5 rounded-full bg-kaccent text-black font-bold text-sm hover:shadow-[0_0_40px_rgba(0,212,170,0.4)] transition-all duration-500 hover:scale-105 uppercase tracking-wider"
            >
              View Investment Terms →
            </a>
            <a
              href="#bangladesh"
              className="px-8 py-3.5 rounded-full glass text-white font-medium text-sm hover:bg-white/10 transition-all duration-500"
            >
              Why Bangladesh Needs This
            </a>
          </div>
        </section>

        <Divider />

        {/* BANGLADESH */}
        <section id="bangladesh" className="py-16 sm:py-20 md:py-28 lg:py-36 px-5 sm:px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12 sm:mb-16 lg:mb-20 reveal">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-6">
                <span className="text-lg">🇧🇩</span>
                <span className="text-[11px] text-neutral-400 uppercase tracking-[0.15em]">
                  For 175 Million People
                </span>
              </div>
              <h2 className="font-bricolage text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold tracking-tight leading-[1.1] sm:leading-[1.05] lg:leading-[0.95]">
                Bangladesh <span className="gradient-red">Cannot Wait</span>
                <br />
                <span className="text-neutral-500 text-3xl lg:text-5xl">
                  And No One Else Is Coming
                </span>
              </h2>
              <p className="text-neutral-400 text-lg mt-6 max-w-3xl mx-auto leading-relaxed">
                <span className="kw kw-box-red">73% out-of-pocket</span> healthcare spending.{" "}
                <span className="kw kw-box-gold">Zero infrastructure</span> for early detection.{" "}
                <span className="kw kw-box-green">175 million people</span> waiting for someone who
                understands.
              </p>
            </div>
            <div className="grid lg:grid-cols-2 gap-5 sm:gap-6 lg:gap-8 mb-16">
              <div className="reveal-left">
                <div className="glass-strong rounded-3xl p-5 sm:p-6 md:p-8 lg:p-10 h-full scan-effect">
                  <h3 className="font-bricolage text-2xl font-semibold mb-2">
                    Economic Growth Trajectory
                  </h3>
                  <div style={{ height: 280 }}>
                    <BdEconChart />
                  </div>
                </div>
              </div>
              <div className="reveal-right">
                <div className="glass-strong rounded-3xl p-5 sm:p-6 md:p-8 lg:p-10 h-full scan-effect">
                  <h3 className="font-bricolage text-2xl font-semibold mb-2">
                    Healthcare Spending Explosion
                  </h3>
                  <div style={{ height: 280 }}>
                    <BdHealthSpendChart />
                  </div>
                </div>
              </div>
            </div>
            <h3 className="font-bricolage text-3xl font-semibold text-center mb-12 reveal">
              How <span className="gradient-text">Every Bangladeshi</span> Wins
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6 mb-16">
              <div className="glass rounded-2xl p-5 sm:p-6 lg:p-8 hover-card reveal" style={{ transitionDelay: "100ms" }}>
                <div className="text-3xl mb-4">👨‍👩‍👧‍👦</div>
                <h4 className="font-bricolage text-xl font-semibold mb-3">
                  A Family&apos;s <span className="kw kw-box-green">Financial Shield</span>
                </h4>
                <p className="text-sm text-neutral-400 leading-relaxed mb-4">
                  Average household spends <span className="kw kw-box-red">BDT 1,605/month</span>. Shukh
                  at <span className="kw kw-box-green">BDT 250/month</span> replaces{" "}
                  <span className="kw kw-box-gold">84%</span> with AI early detection.
                </p>
                <div className="glass rounded-lg p-3 text-center">
                  <div className="text-xs text-neutral-500">Monthly Savings</div>
                  <div className="text-2xl font-light font-bricolage text-kgreen mt-1">~BDT 1,355</div>
                </div>
              </div>
              <div className="glass rounded-2xl p-5 sm:p-6 lg:p-8 hover-card reveal" style={{ transitionDelay: "200ms" }}>
                <div className="text-3xl mb-4">🫀</div>
                <h4 className="font-bricolage text-xl font-semibold mb-3">
                  A Patient&apos;s <span className="kw kw-box-red">Second Chance</span>
                </h4>
                <p className="text-sm text-neutral-400 leading-relaxed mb-4">
                  <span className="kw kw-box-red">Golden Two Hours</span> system activates{" "}
                  <span className="kw kw-box-green">AI-driven primary response</span>. Aura detects
                  cardiac events <span className="kw kw-box-gold">in real-time</span>.
                </p>
                <div className="glass rounded-lg p-3 text-center">
                  <div className="text-xs text-neutral-500">Survival Improvement</div>
                  <div className="text-2xl font-light font-bricolage text-kaccent mt-1">+30-40%</div>
                </div>
              </div>
              <div className="glass rounded-2xl p-5 sm:p-6 lg:p-8 hover-card reveal" style={{ transitionDelay: "300ms" }}>
                <div className="text-3xl mb-4">👩‍💻</div>
                <h4 className="font-bricolage text-xl font-semibold mb-3">
                  A Youth&apos;s <span className="kw kw-box-blue">Launchpad</span>
                </h4>
                <p className="text-sm text-neutral-400 leading-relaxed mb-4">
                  Interns trained on <span className="kw kw-box-purple">real medical AI</span>.{" "}
                  <span className="kw kw-box-green">Next generation</span> of BD AI engineers.
                </p>
                <div className="glass rounded-lg p-3 text-center">
                  <div className="text-xs text-neutral-500">AI Talent/Year</div>
                  <div className="text-2xl font-light font-bricolage text-kaccent2 mt-1">4+</div>
                </div>
              </div>
              <div className="glass rounded-2xl p-5 sm:p-6 lg:p-8 hover-card reveal" style={{ transitionDelay: "400ms" }}>
                <div className="text-3xl mb-4">👵</div>
                <h4 className="font-bricolage text-xl font-semibold mb-3">
                  A Parent&apos;s <span className="kw kw-box-gold">Digital Caregiver</span>
                </h4>
                <p className="text-sm text-neutral-400 leading-relaxed mb-4">
                  <span className="kw kw-box-green">Medicine adherence tracking</span>. Emergency
                  button. Families abroad <span className="kw kw-box-blue">monitor remotely</span>.
                </p>
                <div className="glass rounded-lg p-3 text-center">
                  <div className="text-xs text-neutral-500">Families Served</div>
                  <div className="text-2xl font-light font-bricolage text-kgold mt-1">Millions</div>
                </div>
              </div>
              <div className="glass rounded-2xl p-5 sm:p-6 lg:p-8 hover-card reveal" style={{ transitionDelay: "500ms" }}>
                <div className="text-3xl mb-4">🤰</div>
                <h4 className="font-bricolage text-xl font-semibold mb-3">
                  A Mother&apos;s <span className="kw kw-box-green">Safe Passage</span>
                </h4>
                <p className="text-sm text-neutral-400 leading-relaxed mb-4">
                  <span className="kw kw-box-blue">Pregnancy tracking</span>, midwife on-demand,
                  autism-adapted pathway. ~5,200 maternal deaths/year.
                </p>
                <div className="glass rounded-lg p-3 text-center">
                  <div className="text-xs text-neutral-500">Maternal Deaths/Yr</div>
                  <div className="text-2xl font-light font-bricolage text-kred mt-1">~5,200</div>
                </div>
              </div>
              <div className="glass rounded-2xl p-5 sm:p-6 lg:p-8 hover-card reveal" style={{ transitionDelay: "600ms" }}>
                <div className="text-3xl mb-4">🏪</div>
                <h4 className="font-bricolage text-xl font-semibold mb-3">
                  A Shopkeeper&apos;s <span className="kw kw-box-gold">Revenue Engine</span>
                </h4>
                <p className="text-sm text-neutral-400 leading-relaxed mb-4">
                  Collab Centres = AI-powered health points.{" "}
                  <span className="kw kw-box-blue">40 patients/month</span>.{" "}
                  <span className="kw kw-box-gold">Zero capex</span>.
                </p>
                <div className="glass rounded-lg p-3 text-center">
                  <div className="text-xs text-neutral-500">Extra Income/Month</div>
                  <div className="text-2xl font-light font-bricolage text-kgreen mt-1">~BDT 20,000</div>
                </div>
              </div>
            </div>
            <div className="reveal-scale">
              <div className="shimmer-border glass-strong rounded-3xl p-5 sm:p-7 md:p-8 lg:p-12">
                <h3 className="font-bricolage text-2xl font-semibold mb-2 text-center">
                  Ultimate <span className="gradient-text">Self-Growth Multiplier</span>
                </h3>
                <div style={{ height: 320 }}>
                  <SelfGrowthChart />
                </div>
              </div>
            </div>
          </div>
        </section>

        <Divider accent="rgba(239,68,68,0.15)" />

        {/* PROBLEM */}
        <section id="problem" className="py-16 sm:py-20 md:py-28 lg:py-36 px-5 sm:px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12 sm:mb-16 lg:mb-20 reveal">
              <span className="text-[11px] uppercase tracking-[0.2em] text-kred/80 font-semibold">
                The Crisis
              </span>
              <h2 className="font-bricolage text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold mt-4 tracking-tight leading-[1.1] sm:leading-[1.05] lg:leading-[0.95]">
                Healthcare Is <span className="gradient-red">Systematically Failing</span>
              </h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
              <div className="problem-glow glass rounded-2xl p-5 sm:p-6 lg:p-8 hover-card reveal" style={{ transitionDelay: "100ms" }}>
                <div className="w-12 h-12 rounded-xl bg-kred/10 flex items-center justify-center mb-6">
                  <HeartCrack className="w-6 h-6 text-kred" />
                </div>
                <h3 className="font-bricolage text-xl font-semibold mb-3">
                  <span className="kw kw-box-red">Golden Two Hours</span> — Wasted
                </h3>
                <p className="text-neutral-400 text-sm leading-relaxed">
                  <span className="kw kw-red">First 2 hours determine survival</span>.{" "}
                  <span className="kw kw-box-red">ZERO SYSTEM</span> to activate primary response.
                  Patients die from <span className="kw kw-red">nothing but lost time</span>.
                </p>
              </div>
              <div className="problem-glow glass rounded-2xl p-5 sm:p-6 lg:p-8 hover-card reveal" style={{ transitionDelay: "200ms" }}>
                <div className="w-12 h-12 rounded-xl bg-kred/10 flex items-center justify-center mb-6">
                  <Wallet className="w-6 h-6 text-kred" />
                </div>
                <h3 className="font-bricolage text-xl font-semibold mb-3">
                  <span className="kw kw-box-red">73% OOP</span> — Highest on Earth
                </h3>
                <p className="text-neutral-400 text-sm leading-relaxed">
                  World Bank data: <span className="kw kw-red">among the highest globally</span> and{" "}
                  <span className="kw kw-box-red">STILL RISING</span>. Average:{" "}
                  <span className="kw kw-box-gold">BDT 1,605/month</span> with{" "}
                  <span className="kw kw-box-red">ZERO tech</span> to optimize.
                </p>
              </div>
              <div className="problem-glow glass rounded-2xl p-5 sm:p-6 lg:p-8 hover-card reveal" style={{ transitionDelay: "300ms" }}>
                <div className="w-12 h-12 rounded-xl bg-kred/10 flex items-center justify-center mb-6">
                  <ScanSearch className="w-6 h-6 text-kred" />
                </div>
                <h3 className="font-bricolage text-xl font-semibold mb-3">
                  <span className="kw kw-box-red">ZERO Early Detection</span>
                </h3>
                <p className="text-neutral-400 text-sm leading-relaxed">
                  No <span className="kw kw-red">continuous monitoring</span>. No AI risk scoring.
                  Late-stage discovery = treatment costs{" "}
                  <span className="kw kw-red">10-50x more</span>.
                </p>
              </div>
              <div className="problem-glow glass rounded-2xl p-5 sm:p-6 lg:p-8 hover-card reveal" style={{ transitionDelay: "400ms" }}>
                <div className="w-12 h-12 rounded-xl bg-kred/10 flex items-center justify-center mb-6">
                  <Droplets className="w-6 h-6 text-kred" />
                </div>
                <h3 className="font-bricolage text-xl font-semibold mb-3">
                  Blood Crisis — <span className="kw kw-box-red">Chaos</span>
                </h3>
                <p className="text-neutral-400 text-sm leading-relaxed">
                  No <span className="kw kw-red">real-time donor matching</span>. People{" "}
                  <span className="kw kw-box-red">DIE WAITING</span> while data exists but is{" "}
                  <span className="kw kw-red">unstructured, unusable</span>.
                </p>
              </div>
              <div className="problem-glow glass rounded-2xl p-5 sm:p-6 lg:p-8 hover-card reveal" style={{ transitionDelay: "500ms" }}>
                <div className="w-12 h-12 rounded-xl bg-kred/10 flex items-center justify-center mb-6">
                  <Baby className="w-6 h-6 text-kred" />
                </div>
                <h3 className="font-bricolage text-xl font-semibold mb-3">
                  Women &amp; Children — <span className="kw kw-box-red">Invisible</span>
                </h3>
                <p className="text-neutral-400 text-sm leading-relaxed">
                  No <span className="kw kw-red">pregnancy tracking</span>. ~5,200 maternal
                  deaths/year. Autism pathways <span className="kw kw-box-red">don&apos;t exist</span>.
                </p>
              </div>
              <div className="problem-glow glass rounded-2xl p-5 sm:p-6 lg:p-8 hover-card reveal" style={{ transitionDelay: "600ms" }}>
                <div className="w-12 h-12 rounded-xl bg-kred/10 flex items-center justify-center mb-6">
                  <Pill className="w-6 h-6 text-kred" />
                </div>
                <h3 className="font-bricolage text-xl font-semibold mb-3">
                  Adherence — <span className="kw kw-box-red">Zero Tracking</span>
                </h3>
                <p className="text-neutral-400 text-sm leading-relaxed">
                  Elderly <span className="kw kw-red">miss doses</span>. No{" "}
                  <span className="kw kw-box-red">intelligent reminders</span>. Families abroad have{" "}
                  <span className="kw kw-red">NO VISIBILITY</span>.
                </p>
              </div>
            </div>
            <div className="mt-12 reveal-scale">
              <div
                className="glass-strong rounded-3xl p-8 lg:p-12 border-l-4 border-kred"
                style={{ background: "linear-gradient(135deg,rgba(239,68,68,0.03),rgba(0,0,0,0))" }}
              >
                <h3 className="font-bricolage text-2xl font-semibold mb-4">The Brutal Truth</h3>
                <p className="text-neutral-300 text-lg leading-relaxed">
                  <span className="kw kw-box-red">No foreign company</span> will build this.{" "}
                  <span className="kw kw-box-red">No local conglomerate</span> has the DNA.{" "}
                  <span className="kw kw-box-gold">Kandari-Lab exists</span> because the founder{" "}
                  <span className="kw kw-green">lived this problem</span> — with{" "}
                  <span className="kw kw-box-blue">70% already built</span> before any investment.
                </p>
              </div>
            </div>
          </div>
        </section>

        <Divider />

        {/* SOLUTION */}
        <section id="solution" className="py-16 sm:py-20 md:py-28 lg:py-36 px-5 sm:px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12 sm:mb-16 lg:mb-20 reveal">
              <span className="text-[11px] uppercase tracking-[0.2em] text-kaccent/80 font-semibold">
                The Architecture
              </span>
              <h2 className="font-bricolage text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold mt-4 tracking-tight leading-[1.1] sm:leading-[1.05] lg:leading-[0.95]">
                One Ecosystem.
                <br />
                <span className="gradient-text">Every Problem. Solved.</span>
              </h2>
            </div>
            <div className="grid lg:grid-cols-2 gap-5 sm:gap-6 lg:gap-8 mb-12">
              <div className="reveal-left">
                <div className="solution-glow glass rounded-2xl p-5 sm:p-6 lg:p-8 h-full scan-effect">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-lg bg-kaccent/10 flex items-center justify-center">
                      <Smartphone className="w-5 h-5 text-kaccent" />
                    </div>
                    <div>
                      <h3 className="font-bricolage text-2xl font-semibold">Shukh সুখ</h3>
                      <span className="text-[10px] text-kaccent uppercase tracking-wider">
                        ~70% Built — Launching M5
                      </span>
                    </div>
                  </div>
                  <p className="text-neutral-400 text-sm leading-relaxed mb-6">
                    <span className="kw kw-box-green">Super-app</span>: AI symptom search,
                    consultations, lab, ambulance, blood, e-pharmacy, Care Circle.
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-kaccent flex-shrink-0" />
                      <span className="text-neutral-300">
                        <span className="kw kw-box-green">7 user profiles</span> with smart linking
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-kaccent flex-shrink-0" />
                      <span className="text-neutral-300">
                        <span className="kw kw-box-red">4-level risk engine</span>{" "}
                        (Safe/Minor/Major/Death)
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-kaccent flex-shrink-0" />
                      <span className="text-neutral-300">
                        <span className="kw kw-box-gold">Matir-Bank</span> — 2% auto-cashback
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="reveal-right">
                <div className="solution-glow glass rounded-2xl p-5 sm:p-6 lg:p-8 h-full scan-effect">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-lg bg-kaccent2/10 flex items-center justify-center">
                      <Watch className="w-5 h-5 text-kaccent2" />
                    </div>
                    <div>
                      <h3 className="font-bricolage text-2xl font-semibold">Aura AI Device</h3>
                      <span className="text-[10px] text-kaccent2 uppercase tracking-wider">
                        Working Prototype
                      </span>
                    </div>
                  </div>
                  <p className="text-neutral-400 text-sm leading-relaxed mb-6">
                    <span className="kw kw-box-blue">Neuro-wearable</span>: ECG, EMG, SpO2, temp,
                    vitals → stress/energy → 5-step analysis.{" "}
                    <span className="kw kw-box-red">BD&apos;s first medical wearable</span>.
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-kaccent2 flex-shrink-0" />
                      <span className="text-neutral-300">
                        Retail: <span className="kw kw-box-gold">BDT 2,500</span> | Care:{" "}
                        <span className="kw kw-box-gold">BDT 299/mo</span>
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-kaccent2 flex-shrink-0" />
                      <span className="text-neutral-300">
                        <span className="kw kw-box-green">90% retention</span> on care plans
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-kaccent2 flex-shrink-0" />
                      <span className="text-neutral-300">
                        <span className="kw kw-box-gold">Recurring revenue</span> from care plan
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="reveal-scale">
              <div className="shimmer-border glass-strong rounded-3xl p-5 sm:p-7 md:p-8 lg:p-12">
                <div className="grid lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
                  <div className="lg:col-span-1">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center">
                        <BrainCircuit className="w-5 h-5 text-purple-400" />
                      </div>
                      <div>
                        <h3 className="font-bricolage text-2xl font-semibold">JotnoAI যত্ন</h3>
                        <span className="text-[10px] text-purple-400 uppercase tracking-wider">
                          Built &amp; Trained
                        </span>
                      </div>
                    </div>
                    <p className="text-neutral-400 text-sm leading-relaxed">
                      <span className="kw kw-box-purple">
                        RAG medical assistant + CNN classifiers
                      </span>{" "}
                      — <span className="kw kw-box-green">LIVE</span>.
                    </p>
                  </div>
                  <div className="lg:col-span-2 grid sm:grid-cols-2 gap-4">
                    <div className="glass rounded-xl p-5">
                      <MessageSquareText className="w-5 h-5 text-purple-400 mb-3" />
                      <h4 className="text-sm font-semibold">
                        <span className="kw kw-box-purple">RAG Q&amp;A</span>
                      </h4>
                    </div>
                    <div className="glass rounded-xl p-5">
                      <ImageIcon className="w-5 h-5 text-purple-400 mb-3" />
                      <h4 className="text-sm font-semibold">
                        <span className="kw kw-box-purple">CNN Classifiers</span>
                      </h4>
                    </div>
                    <div className="glass rounded-xl p-5">
                      <ShieldAlert className="w-5 h-5 text-purple-400 mb-3" />
                      <h4 className="text-sm font-semibold">
                        <span className="kw kw-box-red">4-Level Risk</span>
                      </h4>
                    </div>
                    <div className="glass rounded-xl p-5">
                      <Hospital className="w-5 h-5 text-purple-400 mb-3" />
                      <h4 className="text-sm font-semibold">
                        <span className="kw kw-box-blue">Hospital AI</span>
                      </h4>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Divider />

        {/* MARKET */}
        <section className="py-16 sm:py-20 md:py-28 lg:py-36 px-5 sm:px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12 sm:mb-16 lg:mb-20 reveal">
              <span className="text-[11px] uppercase tracking-[0.2em] text-kgold/80 font-semibold">
                Market
              </span>
              <h2 className="font-bricolage text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold mt-4 tracking-tight leading-[1.1] sm:leading-[1.05] lg:leading-[0.95]">
                <span className="gradient-gold">BDT 9,000 Cr</span> TAM
                <br />
                <span className="text-neutral-500 text-2xl lg:text-4xl">
                  We need <span className="kw kw-box-green">0.014%</span> Year 1
                </span>
              </h2>
            </div>
            <div className="max-w-3xl mx-auto reveal-scale">
              <div className="space-y-4">
                <div className="glass rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-neutral-400">TAM</span>
                    <span className="font-bricolage text-xl font-semibold">BDT 9,000 Cr</span>
                  </div>
                  <div className="w-full h-3 rounded-full bg-white/5 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-kaccent to-kaccent2 progress-bar"
                      style={{ width: "100%" }}
                    />
                  </div>
                </div>
                <div className="glass rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-neutral-400">SAM</span>
                    <span className="font-bricolage text-xl font-semibold">BDT 2,520 Cr</span>
                  </div>
                  <div className="w-full h-3 rounded-full bg-white/5 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-kaccent2 to-purple-500 progress-bar"
                      style={{ width: "28%", animationDelay: "300ms" }}
                    />
                  </div>
                </div>
                <div className="glass rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-neutral-400">SOM</span>
                    <span className="font-bricolage text-xl font-semibold gradient-gold">
                      BDT 882 Cr
                    </span>
                  </div>
                  <div className="w-full h-3 rounded-full bg-white/5 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-kgold to-yellow-300 progress-bar"
                      style={{ width: "9.8%", animationDelay: "600ms" }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Divider />

        {/* FINANCIALS */}
        <section id="financial" className="py-16 sm:py-20 md:py-28 lg:py-36 px-5 sm:px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12 sm:mb-16 lg:mb-20 reveal">
              <span className="text-[11px] uppercase tracking-[0.2em] text-kaccent/80 font-semibold">
                Financials
              </span>
              <h2 className="font-bricolage text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold mt-4 tracking-tight leading-[1.1] sm:leading-[1.05] lg:leading-[0.95]">
                The <span className="gradient-text">Numbers</span>
              </h2>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-16">
              <div className="metric-card glass rounded-2xl p-6 reveal">
                <div className="text-[10px] text-neutral-500 uppercase tracking-wider mb-2">
                  Year 1 Revenue
                </div>
                <div className="text-3xl font-light font-bricolage text-white">BDT 12.60L</div>
              </div>
              <div className="metric-card glass rounded-2xl p-6 reveal">
                <div className="text-[10px] text-neutral-500 uppercase tracking-wider mb-2">
                  Year 3 Revenue
                </div>
                <div className="text-3xl font-light font-bricolage gradient-text">BDT 281.13L</div>
              </div>
              <div className="metric-card glass rounded-2xl p-6 reveal">
                <div className="text-[10px] text-neutral-500 uppercase tracking-wider mb-2">
                  <span className="kw kw-box-green">EBITDA+</span>
                </div>
                <div className="text-3xl font-light font-bricolage text-kgreen">Month 10</div>
              </div>
              <div className="metric-card glass rounded-2xl p-6 reveal">
                <div className="text-[10px] text-neutral-500 uppercase tracking-wider mb-2">
                  LTV:CAC
                </div>
                <div className="text-3xl font-light font-bricolage text-kaccent">5.80x</div>
              </div>
            </div>
            <div className="grid lg:grid-cols-2 gap-5 sm:gap-6 lg:gap-8 mb-16">
              <div className="glass rounded-2xl p-5 sm:p-6 lg:p-8 reveal-left">
                <h3 className="font-bricolage text-lg font-semibold mb-6">
                  Monthly Revenue — <span className="kw kw-box-green">Y1</span>
                </h3>
                <div style={{ height: 280 }}>
                  <RevenueChart />
                </div>
              </div>
              <div className="glass rounded-2xl p-5 sm:p-6 lg:p-8 reveal-right">
                <h3 className="font-bricolage text-lg font-semibold mb-6">
                  Breakdown — <span className="kw kw-box-blue">8 Streams</span>
                </h3>
                <div style={{ height: 280 }}>
                  <BreakdownChart />
                </div>
              </div>
            </div>
            <div className="reveal-scale">
              <div className="glass-strong rounded-3xl p-8 lg:p-12">
                <h3 className="font-bricolage text-2xl font-semibold mb-8">
                  3-Year <span className="kw kw-box-gold">P&amp;L</span>
                </h3>
                <div className="overflow-x-auto">
                  <table className="data-table w-full text-sm">
                    <thead>
                      <tr className="text-left text-[10px] text-neutral-500 uppercase tracking-wider">
                        <th className="pb-4 pr-8">Metric</th>
                        <th className="pb-4 pr-8 text-right">Year 1</th>
                        <th className="pb-4 pr-8 text-right">Year 2</th>
                        <th className="pb-4 text-right">Year 3</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="py-4 pr-8 font-medium text-white">Net Revenue</td>
                        <td className="py-4 pr-8 text-right">BDT 12.60L</td>
                        <td className="py-4 pr-8 text-right">BDT 108.13L</td>
                        <td className="py-4 text-right gradient-text font-semibold">BDT 281.13L</td>
                      </tr>
                      <tr>
                        <td className="py-4 pr-8 text-neutral-400">Gross Profit</td>
                        <td className="py-4 pr-8 text-right">BDT 6.56L</td>
                        <td className="py-4 pr-8 text-right">BDT 77.85L</td>
                        <td className="py-4 text-right">BDT 213.66L</td>
                      </tr>
                      <tr>
                        <td className="py-4 pr-8 text-neutral-400">Gross Margin</td>
                        <td className="py-4 pr-8 text-right text-neutral-500">52.1%</td>
                        <td className="py-4 pr-8 text-right text-neutral-500">72.0%</td>
                        <td className="py-4 text-right text-kaccent font-semibold">76.0%</td>
                      </tr>
                      <tr>
                        <td className="py-4 pr-8 text-neutral-400">Fixed Opex</td>
                        <td className="py-4 pr-8 text-right text-kred">-BDT 13.20L</td>
                        <td className="py-4 pr-8 text-right text-kred">-BDT 54.00L</td>
                        <td className="py-4 text-right text-kred">-BDT 168.00L</td>
                      </tr>
                      <tr className="border-t border-white/10">
                        <td className="py-5 pr-8 font-semibold text-white">EBITDA</td>
                        <td className="py-5 pr-8 text-right text-kred font-semibold">-BDT 6.64L</td>
                        <td className="py-5 pr-8 text-right text-kgreen font-semibold">BDT 23.85L</td>
                        <td className="py-5 text-right text-kgreen font-semibold text-lg">
                          BDT 45.66L
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
            <div className="grid lg:grid-cols-2 gap-5 sm:gap-6 lg:gap-8 mt-8">
              <div className="glass rounded-2xl p-5 sm:p-6 lg:p-8 reveal-left">
                <h3 className="font-bricolage text-lg font-semibold mb-6">
                  Year 1 <span className="kw kw-box-red">Costs</span>
                </h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-neutral-400">Fixed Opex</span>
                      <span>BDT 13,20,000</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-white/5">
                      <div
                        className="h-full rounded-full bg-kaccent progress-bar"
                        style={{ width: "62.1%" }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-neutral-400">Variable/COGS</span>
                      <span>BDT 6,03,844</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-white/5">
                      <div
                        className="h-full rounded-full bg-kaccent2 progress-bar"
                        style={{ width: "28.4%", animationDelay: "200ms" }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-neutral-400">Capex</span>
                      <span>BDT 2,00,000</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-white/5">
                      <div
                        className="h-full rounded-full bg-purple-500 progress-bar"
                        style={{ width: "9.4%", animationDelay: "400ms" }}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="glass rounded-2xl p-5 sm:p-6 lg:p-8 reveal-right">
                <h3 className="font-bricolage text-lg font-semibold mb-6">
                  <span className="kw kw-box-green">Cash Balance</span>
                </h3>
                <div style={{ height: 240 }}>
                  <CashflowChart />
                </div>
                <div className="grid grid-cols-3 gap-2 sm:gap-4 mt-4">
                  <div className="text-center">
                    <div className="text-[10px] text-neutral-500">M12 Cash</div>
                    <div className="text-sm sm:text-base lg:text-lg font-light font-bricolage text-kgreen">BDT 7.36L</div>
                  </div>
                  <div className="text-center">
                    <div className="text-[10px] text-neutral-500">M12 Burn</div>
                    <div className="text-sm sm:text-base lg:text-lg font-light font-bricolage text-kgreen">+BDT 88K</div>
                  </div>
                  <div className="text-center">
                    <div className="text-[10px] text-neutral-500">Status</div>
                    <div className="text-sm sm:text-base lg:text-lg font-light font-bricolage text-kgreen">Self-Fund</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Divider />

        {/* TIMELINE */}
        <section id="timeline" className="py-16 sm:py-20 md:py-28 lg:py-36 px-5 sm:px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12 sm:mb-16 lg:mb-20 reveal">
              <span className="text-[11px] uppercase tracking-[0.2em] text-kaccent/80 font-semibold">
                Roadmap
              </span>
              <h2 className="font-bricolage text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold mt-4 tracking-tight leading-[1.1] sm:leading-[1.05] lg:leading-[0.95]">
                Tree <span className="gradient-text">Timeline</span>
              </h2>
            </div>
            <div className="max-w-4xl mx-auto space-y-0 timeline-line">
              <div className="relative flex flex-col md:flex-row items-center gap-8 pb-16 reveal">
                <div className="md:w-1/2 md:text-right md:pr-12">
                  <div className="glass rounded-2xl p-6 hover-card inline-block text-left">
                    <span className="text-[10px] text-kaccent font-mono uppercase tracking-wider">
                      Month 1
                    </span>
                    <h4 className="font-bricolage text-lg font-semibold mt-2">
                      <span className="kw kw-box-green">Foundation</span>
                    </h4>
                    <p className="text-sm text-neutral-400 mt-2">
                      <span className="kw kw-box-gold">BDT 8L</span>. Office, license, equipment.
                    </p>
                  </div>
                </div>
                <div className="relative z-10 flex-shrink-0">
                  <div className="timeline-node" />
                </div>
                <div className="md:w-1/2 md:pl-12">
                  <div className="text-[10px] text-neutral-600 font-mono">Capex: BDT 2L</div>
                </div>
              </div>
              <div className="relative flex flex-col md:flex-row-reverse items-center gap-8 pb-16 reveal">
                <div className="md:w-1/2 md:text-left md:pl-12">
                  <div className="glass rounded-2xl p-6 hover-card inline-block text-left">
                    <span className="text-[10px] text-kaccent2 font-mono uppercase tracking-wider">
                      Month 2-3
                    </span>
                    <h4 className="font-bricolage text-lg font-semibold mt-2">
                      <span className="kw kw-box-blue">Build Sprint</span>
                    </h4>
                    <p className="text-sm text-neutral-400 mt-2">
                      App <span className="kw kw-box-green">70% → 100%</span>. AI, cloud.
                    </p>
                  </div>
                </div>
                <div className="relative z-10 flex-shrink-0">
                  <div
                    className="timeline-node"
                    style={{ background: "#0ea5e9", boxShadow: "0 0 20px rgba(14,165,233,0.5)" }}
                  />
                </div>
                <div className="md:w-1/2 md:text-right md:pr-12">
                  <div className="text-[10px] text-neutral-600 font-mono">Burn: BDT 1.06L/mo</div>
                </div>
              </div>
              <div className="relative flex flex-col md:flex-row-reverse items-center gap-8 pb-16 reveal">
                <div className="md:w-1/2 md:text-left md:pl-12">
                  <div className="shimmer-border glass-strong rounded-2xl p-6 hover-card inline-block text-left">
                    <span className="text-[10px] text-kgold font-mono uppercase tracking-wider">
                      Month 6 — LAUNCH
                    </span>
                    <h4 className="font-bricolage text-lg font-semibold mt-2">
                      <span className="kw kw-box-gold">FIRST REVENUE: BDT 42,704</span>
                    </h4>
                    <p className="text-sm text-neutral-400 mt-2">
                      App v1 live. 8 Centres, 4K users.
                    </p>
                  </div>
                </div>
                <div className="relative z-10 flex-shrink-0">
                  <div
                    className="timeline-node"
                    style={{ background: "#f59e0b", boxShadow: "0 0 20px rgba(245,158,11,0.5)" }}
                  />
                </div>
                <div className="md:w-1/2 md:text-right md:pr-12">
                  <div className="text-[10px] text-kgold font-mono">First BDT 42,704 🎯</div>
                </div>
              </div>
              <div className="relative flex flex-col md:flex-row-reverse items-center gap-8 pb-16 reveal">
                <div className="md:w-1/2 md:text-left md:pl-12">
                  <div className="shimmer-border glass-strong rounded-2xl p-6 hover-card inline-block text-left">
                    <span className="text-[10px] text-kgreen font-mono uppercase tracking-wider">
                      Month 10 — BREAKTHROUGH
                    </span>
                    <h4 className="font-bricolage text-lg font-semibold mt-2">
                      <span className="kw kw-box-green">EBITDA POSITIVE</span>
                    </h4>
                    <p className="text-sm text-neutral-400 mt-2">
                      19K users. <span className="kw kw-box-green">SELF-FUNDING</span>.
                    </p>
                  </div>
                </div>
                <div className="relative z-10 flex-shrink-0">
                  <div
                    className="timeline-node"
                    style={{ background: "#22c55e", boxShadow: "0 0 20px rgba(34,197,94,0.5)" }}
                  />
                </div>
                <div className="md:w-1/2 md:text-right md:pr-12">
                  <div className="text-[10px] text-kgreen font-mono">+BDT 4,676 🎯</div>
                </div>
              </div>
              <div className="relative flex flex-col md:flex-row items-center gap-8 reveal">
                <div className="md:w-1/2 md:text-right md:pr-12">
                  <div className="glass-strong rounded-2xl p-6 hover-card inline-block text-left">
                    <span className="text-[10px] text-kgold font-mono uppercase tracking-wider">
                      Month 12 — EXIT
                    </span>
                    <h4 className="font-bricolage text-lg font-semibold mt-2">
                      <span className="kw kw-box-gold">BDT 12.60L Y1</span>
                    </h4>
                    <p className="text-sm text-neutral-400 mt-2">
                      <span className="kw kw-box-green">30K users</span>. 40 Centres.{" "}
                      <span className="kw kw-box-blue">Series A ready</span>.
                    </p>
                  </div>
                </div>
                <div className="relative z-10 flex-shrink-0">
                  <div
                    className="timeline-node"
                    style={{ background: "#f59e0b", boxShadow: "0 0 20px rgba(245,158,11,0.5)" }}
                  />
                </div>
                <div className="md:w-1/2 md:pl-12">
                  <div className="text-[10px] text-kgold font-mono">Series A →</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Divider />

        {/* INVEST */}
        <section id="invest" className="py-16 sm:py-20 md:py-28 lg:py-36 px-5 sm:px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12 sm:mb-16 lg:mb-20 reveal">
              <span className="text-[11px] uppercase tracking-[0.2em] text-kgold/80 font-semibold">
                The Ask
              </span>
              <h2 className="font-bricolage text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold mt-4 tracking-tight leading-[1.1] sm:leading-[1.05] lg:leading-[0.95]">
                Investment <span className="gradient-gold">Terms</span>
              </h2>
            </div>
            <div className="max-w-4xl mx-auto reveal-scale">
              <div className="shimmer-border glass-strong rounded-3xl p-5 sm:p-7 md:p-8 lg:p-12">
                <div className="grid sm:grid-cols-2 gap-6 sm:gap-8 mb-8 sm:mb-10">
                  <div className="text-center sm:text-left">
                    <div className="text-[10px] text-neutral-500 uppercase tracking-wider mb-2">
                      Ask
                    </div>
                    <div className="text-4xl sm:text-5xl font-light font-bricolage gradient-gold">BDT 16L</div>
                  </div>
                  <div className="text-center sm:text-left">
                    <div className="text-[10px] text-neutral-500 uppercase tracking-wider mb-2">
                      Equity
                    </div>
                    <div className="text-4xl sm:text-5xl font-light font-bricolage text-white">20%</div>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2 sm:gap-4 lg:gap-6 mb-8 sm:mb-10">
                  <div className="glass rounded-xl p-3 sm:p-4 text-center">
                    <div className="text-[10px] text-neutral-500 mb-1">Post-Money</div>
                    <div className="text-sm sm:text-base lg:text-lg font-light font-bricolage">BDT 80L</div>
                  </div>
                  <div className="glass rounded-xl p-3 sm:p-4 text-center">
                    <div className="text-[10px] text-neutral-500 mb-1">Pre-Money</div>
                    <div className="text-sm sm:text-base lg:text-lg font-light font-bricolage">BDT 64L</div>
                  </div>
                  <div className="glass rounded-xl p-3 sm:p-4 text-center">
                    <div className="text-[10px] text-neutral-500 mb-1">Structure</div>
                    <div className="text-sm sm:text-base lg:text-lg font-light font-bricolage">2 Tranches</div>
                  </div>
                </div>
                <div
                  className="h-px mb-10"
                  style={{
                    background:
                      "linear-gradient(90deg,transparent,rgba(255,255,255,0.08),transparent)",
                  }}
                />
                <h3 className="font-bricolage text-lg font-semibold mb-6">
                  <span className="kw kw-box-gold">Investor Protection</span>
                </h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3 text-sm">
                    <ShieldCheck className="w-5 h-5 text-kgreen flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="kw kw-box-white">Joint account</span> — dual signatory
                    </div>
                  </div>
                  <div className="flex items-start gap-3 text-sm">
                    <ShieldCheck className="w-5 h-5 text-kgreen flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="kw kw-box-red">4-mo checkpoint</span> — exit with{" "}
                      <span className="kw kw-box-gold">50% return</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 text-sm">
                    <ShieldCheck className="w-5 h-5 text-kgreen flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="kw kw-box-blue">Milestone-gated T2</span> — not
                      calendar-based
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-16 grid lg:grid-cols-2 gap-5 sm:gap-6 lg:gap-8">
              <div className="glass rounded-2xl p-5 sm:p-6 lg:p-8 reveal-left">
                <h3 className="font-bricolage text-xl font-semibold mb-6">
                  Reality (<span className="kw kw-box-gold">Conservative</span>)
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between py-2 border-b border-white/5">
                    <span className="text-neutral-400">Y1 Revenue</span>
                    <span>BDT 4.80L</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-white/5">
                    <span className="text-neutral-400">Y1 EBITDA</span>
                    <span className="text-kred">-BDT 13.43L</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-neutral-400">Verdict</span>
                    <span className="text-kgold">Tight — raise M10</span>
                  </div>
                </div>
              </div>
              <div className="glass rounded-2xl p-5 sm:p-6 lg:p-8 reveal-right">
                <h3 className="font-bricolage text-xl font-semibold mb-6">
                  Expected (<span className="kw kw-box-green">Optimistic</span>)
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between py-2 border-b border-white/5">
                    <span className="text-neutral-400">Y1 Revenue</span>
                    <span>BDT 28.24L</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-white/5">
                    <span className="text-neutral-400">Y1 EBITDA</span>
                    <span className="text-kgreen">+BDT 1.95L</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-neutral-400">Verdict</span>
                    <span className="text-kgreen">
                      <span className="kw kw-box-green">Fully funded</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Divider />

        {/* TEAM — BRAIN NEURON SECTION */}
        <section className="py-16 sm:py-20 md:py-28 lg:py-36 px-5 sm:px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-10 sm:mb-14 lg:mb-16 reveal">
              <span className="text-[11px] uppercase tracking-[0.2em] text-kaccent/80 font-semibold">
                The Team
              </span>
              <h2 className="font-bricolage text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mt-4 tracking-tight">
                One Brain. <span className="gradient-text">Four Execution Arms.</span>
              </h2>
              <p className="text-neutral-400 text-lg mt-4 max-w-2xl mx-auto">
                The CEO&apos;s vision fires neuron signals to every team member —{" "}
                <span className="kw kw-box-green">live, animated, interconnected</span>.
              </p>
            </div>

            <div className="team-brain-container reveal-scale">
              <TeamBrainCanvas />

              {/* CEO Card (overlaid on brain) */}
              <div
                className="team-member-card ceo-card glass rounded-2xl p-5 w-56 hidden lg:block"
                style={{ left: "50%", top: "50%", transform: "translate(-50%,-50%)" }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className="w-12 h-12 rounded-full bg-gradient-to-br from-kred to-orange-500 flex items-center justify-center text-white font-bold text-lg font-bricolage flex-shrink-0"
                    style={{ boxShadow: "0 0 20px rgba(239,68,68,0.3)" }}
                  >
                    M
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm leading-tight">Mahir Shariar Mahin</h4>
                    <p className="text-[10px] text-kred font-semibold uppercase tracking-wider">
                      CEO &amp; Founder
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-neutral-500">Monthly</span>
                  <span className="text-sm font-light font-bricolage text-white">BDT 40,000</span>
                </div>
                <div className="mt-2 h-px bg-gradient-to-r from-kred/30 via-kred/10 to-transparent" />
                <p className="text-[10px] text-neutral-500 mt-2">
                  Vision · Product · Full-Stack Leadership
                </p>
              </div>

              {/* Luban Card */}
              <div
                className="team-member-card glass rounded-2xl p-5 w-52 hidden lg:block"
                style={{ left: "8%", top: "18%", transform: "translate(0,0)" }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-kaccent2 to-purple-500 flex items-center justify-center text-white font-bold text-base font-bricolage flex-shrink-0">
                    L
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm">Luban</h4>
                    <p className="text-[10px] text-kaccent2">IoT &amp; Robotics Lead</p>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-neutral-500">EEE</span>
                  <span className="text-sm font-light font-bricolage">BDT 15,000</span>
                </div>
                <div className="mt-2 h-px bg-white/5" />
                <p className="text-[10px] text-neutral-500 mt-2">Aura HW · Circuits · IC Design</p>
              </div>

              {/* Shabbin Card */}
              <div
                className="team-member-card glass rounded-2xl p-5 w-52 hidden lg:block"
                style={{ right: "8%", top: "18%", transform: "translate(0,0)" }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-base font-bricolage flex-shrink-0">
                    S
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm">Shabbin</h4>
                    <p className="text-[10px] text-purple-400">Full-Stack AI/ML</p>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-neutral-500">CSE</span>
                  <span className="text-sm font-light font-bricolage">BDT 25,000</span>
                </div>
                <div className="mt-2 h-px bg-white/5" />
                <p className="text-[10px] text-neutral-500 mt-2">CNN · RAG Engine · Backend</p>
              </div>

              {/* Nabeel Card */}
              <div
                className="team-member-card glass rounded-2xl p-5 w-52 hidden lg:block"
                style={{ left: "50%", bottom: "-2%", transform: "translate(-50%,0)" }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-kgold to-orange-500 flex items-center justify-center text-black font-bold text-base font-bricolage flex-shrink-0">
                    N
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm">Nabeel Bhai</h4>
                    <p className="text-[10px] text-kgold">Operations &amp; Intern Lead</p>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-neutral-500">EEE</span>
                  <span className="text-[10px] text-neutral-500 font-bricolage">Intern Team</span>
                </div>
                <div className="mt-2 h-px bg-white/5" />
                <p className="text-[10px] text-neutral-500 mt-2">
                  Management · Collab Network · Coordination
                </p>
              </div>

              {/* Mobile Team Cards (visible only on small screens) */}
              <div className="lg:hidden space-y-3 mt-4">
                <div className="ceo-card glass rounded-2xl p-5">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-kred to-orange-500 flex items-center justify-center text-white font-bold text-lg font-bricolage">
                      M
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm">Mahir Shariar Mahin</h4>
                      <p className="text-[10px] text-kred font-semibold uppercase tracking-wider">
                        CEO &amp; Founder
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-neutral-500">Monthly</span>
                    <span className="text-sm font-light font-bricolage text-white">BDT 40,000</span>
                  </div>
                </div>
                <div className="glass rounded-2xl p-5">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-kaccent2 to-purple-500 flex items-center justify-center text-white font-bold text-base font-bricolage">
                      L
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm">Luban</h4>
                      <p className="text-[10px] text-kaccent2">IoT &amp; Robotics · EEE</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-neutral-500">Monthly</span>
                    <span className="text-sm font-light font-bricolage">BDT 15,000</span>
                  </div>
                </div>
                <div className="glass rounded-2xl p-5">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-base font-bricolage">
                      S
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm">Shabbin</h4>
                      <p className="text-[10px] text-purple-400">Full-Stack AI/ML · CSE</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-neutral-500">Monthly</span>
                    <span className="text-sm font-light font-bricolage">BDT 25,000</span>
                  </div>
                </div>
                <div className="glass rounded-2xl p-5">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-kgold to-orange-500 flex items-center justify-center text-black font-bold text-base font-bricolage">
                      N
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm">Nabeel Bhai</h4>
                      <p className="text-[10px] text-kgold">Operations · EEE</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-neutral-500">Role</span>
                    <span className="text-[10px] text-neutral-500">Intern Lead</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 text-center reveal">
              <p className="text-sm text-neutral-500">
                Interns: <span className="text-neutral-400">Mehek (EEE)</span> ·{" "}
                <span className="text-neutral-400">Istiake (EEE)</span> ·{" "}
                <span className="text-neutral-400">Maria (EEE)</span> ·{" "}
                <span className="text-neutral-400">Fahad (CSE)</span> — R&amp;D, AI, IoT, Circuits
              </p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 sm:py-20 md:py-28 lg:py-36 px-5 sm:px-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-kgold/5 to-transparent" />
          <div className="max-w-3xl mx-auto text-center relative z-10 reveal-scale">
            <div className="shimmer-border glass-strong rounded-3xl p-12 lg:p-16">
              <h2 className="font-bricolage text-4xl lg:text-5xl font-bold mt-4 mb-6 tracking-tight leading-[0.95]">
                BDT 16 Lakh.
                <br />
                <span className="gradient-gold">20% of Bangladesh&apos;s Health Future.</span>
              </h2>
              <p className="text-neutral-400 text-lg leading-relaxed mb-10 max-w-xl mx-auto">
                For the <span className="kw kw-box-gold">cost of a used car</span>, you get{" "}
                <span className="kw kw-box-green">20%</span> of a company that will{" "}
                <span className="kw kw-box-red">save lives</span> and prove{" "}
                <span className="kw kw-box-blue">BD can build world-class AI</span>.
              </p>
              <a
                href="mailto:contact@kandarilab.com"
                className="inline-block px-10 py-4 rounded-full bg-kgold text-black font-bold text-sm hover:shadow-[0_0_40px_rgba(245,158,11,0.4)] transition-all duration-500 hover:scale-105 uppercase tracking-wider"
              >
                Contact CEO — Mahir Shariar Mahin →
              </a>
              <p className="text-xs text-neutral-600 mt-6">
                Confidential. Qualified investors only.
              </p>
            </div>
          </div>
        </section>

        <footer className="py-12 px-6 border-t border-white/5">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-kaccent to-kaccent2 flex items-center justify-center">
                <span className="text-black font-bold text-xs font-bricolage">ক</span>
              </div>
              <span className="text-sm text-neutral-500">© 2025 Kandari-Lab কাণ্ডারী-ল্যাব</span>
            </div>
            <p className="text-[10px] text-neutral-600">CONFIDENTIAL</p>
          </div>
        </footer>
      </main>
    </div>
  );
}
