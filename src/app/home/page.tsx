"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { LandingNavbar } from "@/components/landing/LandingNavbar";
import { ArrowRight } from "lucide-react";

function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8%" }}
      transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94], delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function LandingPage() {
  return (
    <div className="light-page relative min-h-screen overflow-x-hidden">
      <LandingNavbar />

      <main className="w-full">

        {/* ── HERO ── */}
        <section className="min-h-[92vh] flex flex-col justify-end pb-16 sm:pb-28 px-6 sm:px-14 md:px-28 relative">
          {/* Gradient orb background */}
          <div className="absolute -top-40 right-0 w-96 h-96 bg-gradient-to-br from-brand/20 via-aurora/10 to-transparent rounded-full blur-3xl -z-10" />

          <Reveal>
            <p className="text-[11px] font-mono text-brand uppercase tracking-[0.2em] mb-6 font-semibold">
              Academic Intelligence Platform
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="text-display max-w-[16ch] mb-14 mt-[22vh] sm:mt-0 bg-gradient-to-r from-ink via-ink to-ink-secondary bg-clip-text text-transparent">
              Outcomes,{" "}
              <span className="text-brand italic font-medium">mapped</span>{" "}
              without compromise.
            </h1>
          </Reveal>

          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-10 sm:gap-0">
            <Reveal delay={0.16} className="max-w-lg">
              <p className="text-body text-lg leading-relaxed">
                We replaced manual taxonomy alignment with an extraction engine
                built for universities that treat accreditation as an exact science.
              </p>
            </Reveal>

            <Reveal delay={0.24}>
              <Link
                href="/login"
                className="group inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-brand to-brand-dim text-white font-medium text-sm rounded-lg shadow-lg shadow-brand/25 hover:shadow-xl hover:shadow-brand/35 transition-all duration-300 hover:-translate-y-0.5"
              >
                <span>Enter Platform</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
            </Reveal>
          </div>

          <div className="w-full h-[1px] bg-gradient-to-r from-ink-ghost via-ink-ghost to-transparent mt-10" />
        </section>

        {/* ── PROBLEM NARRATIVE ── */}
        <section id="platform" className="py-28 sm:py-40 px-6 sm:px-14 md:px-28 relative">
          {/* Gradient background */}
          <div className="absolute -left-40 top-0 w-96 h-96 bg-gradient-to-br from-insight/15 via-attain/10 to-transparent rounded-full blur-3xl -z-10" />

          <div className="max-w-3xl ml-auto">
            <Reveal>
              <p className="text-[10px] font-mono text-brand uppercase tracking-[0.25em] mb-5 font-semibold">
                The Problem
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <h2 className="text-h1 mb-10">
                The compliance burden, <span className="text-brand">shattered.</span>
              </h2>
            </Reveal>

            <Reveal delay={0.14}>
              <p className="text-body text-lg indent-16 mb-8 leading-relaxed">
                Faculty spend hundreds of hours categorizing Bloom's Taxonomy levels
                and mapping course outcomes to program objectives. The results are
                inconsistent, audits stall, and academic talent is wasted on clerical labor.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="text-body text-lg ml-16 leading-relaxed font-medium text-brand">
                We consider this unacceptable.
              </p>
            </Reveal>
          </div>
        </section>

        {/* ── CAPABILITIES ── */}
        <section id="solutions" className="py-20 sm:py-32 px-6 sm:px-14 md:px-28 relative">
          <Reveal>
            <p className="text-[10px] font-mono text-brand uppercase tracking-[0.25em] mb-14 font-semibold">
              How It Works
            </p>
          </Reveal>

          <div className="flex flex-col">
            {[
              {
                num: "01",
                title: "Intelligent Syllabus Parse",
                body: "Upload raw PDFs. The engine reads, isolates, and formally structures your syllabus into an exact Bloom's dimension matrix without human intervention.",
                icon: "🔬",
              },
              {
                num: "02",
                title: "Multi-Dimensional Topology",
                body: "Experience correlations through organic force-directed clusters. See the exact strength of CO–PO–PSO relationships intuitively mapped across the entire curriculum.",
                icon: "🔗",
              },
              {
                num: "03",
                title: "Attainment Foresight",
                body: "Cross-reference historical cohorts instantly. Surface risk vectors in current student populations before mid-semester assessments are finalized.",
                icon: "📈",
              },
            ].map((item, i) => (
              <Reveal key={item.num} delay={0.06 * i}>
                <div className="flex flex-col lg:flex-row gap-4 lg:gap-20 py-14 border-t border-ink-ghost/40 group hover:border-brand/30 transition-colors duration-400">
                  <div className="lg:w-44 shrink-0 flex items-start gap-4">
                    <div className="flex flex-col gap-2">
                      <span className="text-2xl">{item.icon}</span>
                      <span className="text-xs font-mono font-semibold text-brand">{item.num}</span>
                    </div>
                  </div>
                  <div className="flex-1 max-w-2xl">
                    <h3 className="text-h2 mb-4 group-hover:text-brand transition-colors duration-400">
                      {item.title}
                    </h3>
                    <p className="text-body leading-relaxed">
                      {item.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ── FINAL SECTION ── */}
        <section
          id="accreditation"
          className="min-h-[70vh] flex flex-col justify-center items-center py-28 px-6 sm:px-14 md:px-28 bg-gradient-to-b from-void to-cosmic relative overflow-hidden"
        >
          {/* Gradient orbs */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute -right-40 -top-40 w-96 h-96 bg-gradient-to-br from-brand/15 via-aurora/10 to-transparent rounded-full blur-3xl" />
            <div className="absolute -left-40 -bottom-40 w-96 h-96 bg-gradient-to-tr from-insight/15 via-attain/10 to-transparent rounded-full blur-3xl" />
          </div>

          <Reveal>
            <p className="text-[10px] font-mono text-brand uppercase tracking-[0.25em] mb-8 text-center font-semibold">
              Endgame
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <h2 className="text-[clamp(2.4rem,6vw,5rem)] font-display font-semibold text-center leading-[0.92] tracking-tight mb-6">
              Audit{" "}
              <span className="text-brand italic font-medium">perfected.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.14}>
            <p className="text-center text-lg text-ink-secondary max-w-lg mx-auto mb-14 font-normal leading-relaxed">
              NBA, ABET, and NAAC workflows consolidated into a singular,
              irrefutable system of record.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <Link
              href="/login"
              className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-brand to-brand-dim text-white text-sm font-medium rounded-lg shadow-lg shadow-brand/30 hover:shadow-xl hover:shadow-brand/40 transition-all duration-300 hover:-translate-y-0.5"
            >
              Access Platform
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Reveal>
        </section>

        {/* ── FOOTER ── */}
        <footer className="px-6 sm:px-14 md:px-28 py-12 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-mono text-ink-tertiary border-t border-ink-ghost/40">
          <span className="font-medium">© {new Date().getFullYear()} Nexus Engine</span>
          <div className="flex gap-8 sm:gap-12">
            <span className="hover:text-brand transition-colors cursor-pointer">SOC2 Certified</span>
            <span className="hover:text-brand transition-colors cursor-pointer">Enterprise Ready</span>
          </div>
        </footer>
      </main>
    </div>
  );
}
