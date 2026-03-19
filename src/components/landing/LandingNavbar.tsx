"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

export function LandingNavbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <motion.nav
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.15 }}
      className={`w-full flex items-center justify-between py-5 px-6 sm:px-14 md:px-28 fixed top-0 left-0 z-50 transition-all duration-400 ${
        scrolled
          ? "bg-cosmic/95 backdrop-blur-lg border-b border-ink-ghost/30 shadow-sm"
          : "bg-transparent"
      }`}
    >
      <Link href="/home" className="flex flex-col group">
        <span className="font-display font-bold text-ink text-[16px] leading-none tracking-tight group-hover:text-brand transition-colors duration-300">
          Vignan&apos;s
        </span>
        <span className="font-mono text-brand text-[9px] tracking-[0.18em] uppercase mt-0.5 font-semibold">
          Nexus Engine
        </span>
      </Link>

      <div className="flex items-center gap-7">
        <div className="hidden sm:flex items-center gap-8 text-[13px]">
          {[
            { href: "#platform", label: "Platform" },
            { href: "#solutions", label: "Solutions" },
            { href: "#accreditation", label: "Accreditation" },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-ink-secondary hover:text-brand font-medium transition-colors duration-250"
            >
              {item.label}
            </a>
          ))}
        </div>

        <Link
          href="/login"
          className="text-[12px] font-semibold text-white bg-gradient-to-r from-brand to-brand-dim px-4 py-2 rounded-lg hover:shadow-lg hover:shadow-brand/30 transition-all duration-250 hover:-translate-y-0.5"
        >
          Sign In
        </Link>
      </div>
    </motion.nav>
  );
}
