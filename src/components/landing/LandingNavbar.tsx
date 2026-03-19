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
          ? "bg-cosmic/90 backdrop-blur-md border-b border-ink-ghost/40"
          : "bg-transparent"
      }`}
    >
      <Link href="/home" className="flex flex-col">
        <span className="font-display font-medium text-ink text-[15px] leading-none tracking-tight">
          Vignan&apos;s
        </span>
        <span className="font-mono text-ink-faint text-[9px] tracking-[0.18em] uppercase mt-0.5">
          Nexus Engine
        </span>
      </Link>

      <div className="flex items-center gap-7">
        <div className="hidden sm:flex items-center gap-7 text-[13px] text-ink-tertiary">
          {[
            { href: "#platform", label: "Platform" },
            { href: "#solutions", label: "Solutions" },
            { href: "#accreditation", label: "Accreditation" },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-ink transition-colors duration-250"
            >
              {item.label}
            </a>
          ))}
        </div>

        <Link
          href="/login"
          className="text-[12px] font-medium text-ink-secondary hover:text-ink border-b border-transparent hover:border-ink-faint pb-0.5 transition-all duration-250"
        >
          Sign In
        </Link>
      </div>
    </motion.nav>
  );
}
