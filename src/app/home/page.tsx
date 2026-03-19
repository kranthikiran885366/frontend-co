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
        <section className="min-h-[92vh] flex flex-col justify-end pb-16 sm:pb-28 px-6 sm:px-14 md:px-28">
          <Reveal>
            <p className="text-[11px] font-mono text-ink-tertiary uppercase tracking-[0.2em] mb-6">
              Academic Intelligence Platform
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="text-display max-w-[16ch] mb-14 mt-[22vh] sm:mt-0">
              Outcomes,{" "}
              <span className="text-ink-tertiary italic">mapped</span>{" "}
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
                className="group inline-flex items-center gap-3 text-sm font-medium text-ink hover:text-brand transition-colors duration-300"
              >
                <span>Enter Platform</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
            </Reveal>
          </div>

          <div className="w-full h-[1px] bg-ink-ghost mt-10" />
        </section>

        {/* ── PROBLEM NARRATIVE ── */}
        <section id="platform" className="py-28 sm:py-40 px-6 sm:px-14 md:px-28">
          <div className="max-w-3xl ml-auto">
            <Reveal>
              <p className="text-[10px] font-mono text-brand uppercase tracking-[0.25em] mb-5">
                The Problem
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <h2 className="text-h1 mb-10">
                The compliance burden, shattered.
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
              <p className="text-body text-lg ml-16 leading-relaxed">
                We consider this unacceptable.
              </p>
            </Reveal>
          </div>
        </section>

        {/* ── CAPABILITIES ── */}
        <section id="solutions" className="py-20 sm:py-32 px-6 sm:px-14 md:px-28">
          <Reveal>
            <p className="text-[10px] font-mono text-brand uppercase tracking-[0.25em] mb-14">
              How It Works
            </p>
          </Reveal>

          <div className="flex flex-col">
            {[
              {
                num: "01",
                title: "Intelligent Syllabus Parse",
                body: "Upload raw PDFs. The engine reads, isolates, and formally structures your syllabus into an exact Bloom's dimension matrix without human intervention.",
              },
              {
                num: "02",
                title: "Multi-Dimensional Topology",
                body: "Experience correlations through organic force-directed clusters. See the exact strength of CO–PO–PSO relationships intuitively mapped across the entire curriculum.",
              },
              {
                num: "03",
                title: "Attainment Foresight",
                body: "Cross-reference historical cohorts instantly. Surface risk vectors in current student populations before mid-semester assessments are finalized.",
              },
            ].map((item, i) => (
              <Reveal key={item.num} delay={0.06 * i}>
                <div className="flex flex-col lg:flex-row gap-4 lg:gap-20 py-14 border-t border-ink-ghost/60 group">
                  <div className="lg:w-44 shrink-0 flex items-start gap-4">
                    <span className="text-xs font-mono text-ink-faint">{item.num}</span>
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
          className="min-h-[70vh] flex flex-col justify-center items-center py-28 px-6 sm:px-14 md:px-28 bg-void"
        >
          <Reveal>
            <p className="text-[10px] font-mono text-ink-tertiary uppercase tracking-[0.25em] mb-8 text-center">
              Endgame
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <h2 className="text-[clamp(2.4rem,6vw,5rem)] font-display font-medium text-center leading-[0.92] tracking-tight mb-6">
              Audit{" "}
              <span className="text-ink-tertiary italic font-light">perfected.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.14}>
            <p className="text-center text-lg text-ink-secondary max-w-lg mx-auto mb-14 font-light leading-relaxed">
              NBA, ABET, and NAAC workflows consolidated into a singular, 
              irrefutable system of record.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <Link
              href="/login"
              className="group inline-flex items-center gap-3 px-8 py-4 bg-ink text-cosmic text-sm font-medium hover:bg-ink-secondary transition-colors duration-300"
            >
              Access Platform
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Reveal>
        </section>

        {/* ── FOOTER ── */}
        <footer className="px-6 sm:px-14 md:px-28 py-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-mono text-ink-faint">
          <span>© {new Date().getFullYear()} Nexus Engine</span>
          <div className="flex gap-10">
            <span>SOC2 Certified</span>
            <span>Enterprise Ready</span>
          </div>
        </footer>
      </main>
    </div>
  );
}
