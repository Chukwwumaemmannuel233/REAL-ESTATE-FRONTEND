"use client";

import Image from "next/image";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { heroStats } from "./home-data";
import AuthGateLink from "@/components/shared/AuthGateLink";
import PublicHeader from "@/components/shared/PublicHeader";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden px-4 pt-4 sm:px-6 sm:pt-6">
      <div className="absolute inset-x-0 top-0 -z-10 h-[36rem] bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.18),transparent_30%),radial-gradient(circle_at_top_left,rgba(13,110,92,0.24),transparent_28%)]" />
      <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/15 bg-[#0b1513] p-3 shadow-[0_40px_120px_rgba(0,0,0,0.28)] sm:p-4 md:p-6">
        <PublicHeader theme="dark" />

        <div className="mt-4 lg:hidden">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-4"
          >
            <div className="relative min-h-[22rem] overflow-hidden rounded-[1.75rem] border border-white/15">
              <motion.div
                animate={{ scale: [1, 1.06, 1], x: [0, -10, 0], y: [0, -6, 0] }}
                transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0"
              >
                <Image
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDSQToo5z2p4ti5tiQQHwd2PnB1VhIRHz2hMGoWdq9lsgWYxbUQKMV-VM_jpD-_ngfI9EoxdDCPnFYNvnvVQ2wj6dSPK1tDCF7-lqcOYHX9IMT_Ky37Bip0uxnZEi7hGKGIS6ye2VAW4SuslfRaD25vfXp7CAf7Y8qPvYQUt7mVQ0FjxoxiV4deuEpNgb8-vsF07jIaHtqK7vEEqoH7yyh8NUBK_QNiHmz-uVHjL45V5qSaXuLQkM4mr2HtNggzntETCMHt6ol_SSc"
                  alt="Luxury villa with an infinity pool"
                  fill
                  priority
                  sizes="100vw"
                  className="object-cover"
                />
              </motion.div>
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.08),rgba(0,0,0,0.72))]" />
              <div className="absolute inset-x-4 top-4 rounded-[1.25rem] border border-white/20 bg-black/22 p-4 backdrop-blur-md">
                <p className="text-[11px] uppercase tracking-[0.28em] text-white/52">
                  Signature spotlight
                </p>
                <p className="font-headline mt-2 text-lg font-bold tracking-[-0.05em] text-white">
                  The Obsidian Residence
                </p>
                <p className="mt-1 text-xs leading-6 text-white/72">
                  Sunset Strip views, wellness suite, collector-grade interiors.
                </p>
              </div>
              <div className="absolute inset-x-4 bottom-4 grid grid-cols-2 gap-3">
                <div className="rounded-[1.15rem] border border-white/20 bg-white/8 p-4 backdrop-blur-md">
                  <p className="text-xs text-white/60">Starting from</p>
                  <p className="font-headline mt-1 text-2xl font-bold tracking-[-0.05em] text-white">
                    $9.4M
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-2 rounded-[1.15rem] border border-white/20 bg-white/8 p-4 text-center backdrop-blur-md">
                  <div>
                    <p className="font-headline text-xl font-bold text-white">6</p>
                    <p className="text-[10px] uppercase tracking-[0.18em] text-white/48">
                      Beds
                    </p>
                  </div>
                  <div>
                    <p className="font-headline text-xl font-bold text-white">8</p>
                    <p className="text-[10px] uppercase tracking-[0.18em] text-white/48">
                      Baths
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-[1.75rem] border border-white/15 bg-[linear-gradient(180deg,rgba(255,255,255,0.07),rgba(255,255,255,0.02))] p-5">
              <div className="space-y-5">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#f2df98]">
                  <span className="h-2 w-2 rounded-full bg-[#d4af37]" />
                  Curated private portfolio
                </div>
                <div className="space-y-4">
                  <h1 className="font-headline text-[2.2rem] font-extrabold leading-[0.95] tracking-[-0.06em] text-white">
                    Real estate that feels as elevated as the life around it.
                  </h1>
                  <p className="text-sm leading-7 text-white/68">
                    We design buying and selling experiences for premium homes,
                    penthouses, and destination estates with editorial polish
                    and serious market intelligence.
                  </p>
                </div>
              </div>

              <div className="mt-7 space-y-3 rounded-[1.35rem] border border-white/15 bg-black/18 p-4">
                <input
                  type="text"
                  placeholder="City or postcode"
                  className="min-w-0 rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none"
                />
                <div className="grid grid-cols-2 gap-3">
                  <select className="rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white outline-none">
                    <option>Property type</option>
                    <option>Villa</option>
                    <option>Penthouse</option>
                    <option>Waterfront</option>
                  </select>
                  <select className="rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white outline-none">
                    <option>Budget range</option>
                    <option>$2M - $5M</option>
                    <option>$5M - $10M</option>
                    <option>$10M+</option>
                  </select>
                </div>
                <AuthGateLink
                  target="/"
                  className="block w-full rounded-2xl bg-[#d4af37] px-6 py-4 text-center text-sm font-semibold text-[#0b1513] shadow-[0_20px_40px_rgba(212,175,55,0.25)] transition hover:-translate-y-0.5"
                >
                  Start Search
                </AuthGateLink>
              </div>

              <div className="mt-6 grid gap-3">
                {heroStats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.7, delay: 0.2 + index * 0.08 }}
                  className="rounded-[1.15rem] border border-white/15 bg-white/4 p-4"
                >
                  <AnimatedStatValue stat={stat} className="font-headline text-2xl font-bold tracking-[-0.05em] text-white" />
                  <p className="mt-1 text-xs text-white/60">{stat.label}</p>
                </motion.div>
              ))}
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-4 hidden gap-4 lg:grid lg:grid-cols-[1.1fr_0.9fr] lg:gap-6">
          <motion.div
            initial={{ opacity: 0, x: -44 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between rounded-[1.75rem] border border-white/15 bg-[linear-gradient(180deg,rgba(255,255,255,0.07),rgba(255,255,255,0.02))] p-9"
          >
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/30 bg-[#d4af37]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-[#f2df98]">
                <span className="h-2 w-2 rounded-full bg-[#d4af37]" />
                Curated private portfolio
              </div>
              <div className="space-y-5">
                <h1 className="font-headline max-w-2xl text-5xl font-extrabold leading-[0.95] tracking-[-0.06em] text-white xl:text-7xl">
                  Real estate that feels as elevated as the life around it.
                </h1>
                <p className="max-w-xl text-base leading-7 text-white/68">
                  We design buying and selling experiences for premium homes,
                  penthouses, and destination estates with editorial polish and
                  serious market intelligence.
                </p>
              </div>
            </div>

            <div className="mt-10 grid gap-4 xl:grid-cols-[1fr_auto]">
              <div className="grid gap-3 rounded-[1.5rem] border border-white/15 bg-black/20 p-4 xl:grid-cols-3">
                <input
                  type="text"
                  placeholder="City or postcode"
                  className="min-w-0 rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none"
                />
                <select className="rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white outline-none">
                  <option>Property type</option>
                  <option>Villa</option>
                  <option>Penthouse</option>
                  <option>Waterfront</option>
                </select>
                <select className="rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white outline-none">
                  <option>Budget range</option>
                  <option>$2M - $5M</option>
                  <option>$5M - $10M</option>
                  <option>$10M+</option>
                </select>
              </div>
              <AuthGateLink
                target="/"
                className="rounded-2xl bg-[#d4af37] px-6 py-4 text-sm font-semibold text-[#0b1513] shadow-[0_20px_40px_rgba(212,175,55,0.25)] transition hover:-translate-y-0.5"
              >
                Start Search
              </AuthGateLink>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {heroStats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.7, delay: 0.2 + index * 0.1 }}
                  className="rounded-[1.25rem] border border-white/15 bg-white/4 p-4"
                >
                  <AnimatedStatValue stat={stat} className="font-headline text-3xl font-bold tracking-[-0.05em] text-white" />
                  <p className="mt-1 text-xs text-white/60">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 44 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative min-h-[32rem] overflow-hidden rounded-[1.75rem] border border-white/15"
          >
            <motion.div
              animate={{ scale: [1, 1.05, 1], x: [0, -14, 0], y: [0, -8, 0] }}
              transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDSQToo5z2p4ti5tiQQHwd2PnB1VhIRHz2hMGoWdq9lsgWYxbUQKMV-VM_jpD-_ngfI9EoxdDCPnFYNvnvVQ2wj6dSPK1tDCF7-lqcOYHX9IMT_Ky37Bip0uxnZEi7hGKGIS6ye2VAW4SuslfRaD25vfXp7CAf7Y8qPvYQUt7mVQ0FjxoxiV4deuEpNgb8-vsF07jIaHtqK7vEEqoH7yyh8NUBK_QNiHmz-uVHjL45V5qSaXuLQkM4mr2HtNggzntETCMHt6ol_SSc"
                alt="Luxury villa with an infinity pool"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </motion.div>
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.04),rgba(0,0,0,0.62))]" />
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-x-5 top-5 rounded-[1.25rem] border border-white/20 bg-black/20 p-5 backdrop-blur-md"
            >
              <p className="text-xs uppercase tracking-[0.28em] text-white/55">
                Signature spotlight
              </p>
              <p className="font-headline mt-2 text-2xl font-bold tracking-[-0.05em] text-white">
                The Obsidian Residence
              </p>
              <p className="mt-1 text-sm text-white/70">
                Sunset Strip views, wellness suite, collector-grade interiors.
              </p>
            </motion.div>
            <div className="absolute inset-x-5 bottom-5 grid gap-4 md:grid-cols-[1fr_auto]">
              <motion.div
                animate={{ y: [0, 4, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="rounded-[1.25rem] border border-white/20 bg-white/8 p-5 backdrop-blur-md"
              >
                <p className="text-sm text-white/65">Starting from</p>
                <p className="font-headline mt-1 text-4xl font-bold tracking-[-0.05em] text-white">
                  $9.4M
                </p>
              </motion.div>
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
                className="grid grid-cols-2 gap-3 rounded-[1.25rem] border border-white/20 bg-white/8 p-5 text-center backdrop-blur-md"
              >
                <div>
                  <p className="font-headline text-2xl font-bold text-white">6</p>
                  <p className="text-xs uppercase tracking-[0.2em] text-white/50">
                    Bedrooms
                  </p>
                </div>
                <div>
                  <p className="font-headline text-2xl font-bold text-white">8</p>
                  <p className="text-xs uppercase tracking-[0.2em] text-white/50">
                    Bathrooms
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

type HeroStat = (typeof heroStats)[number];

function AnimatedStatValue({
  stat,
  className,
}: {
  stat: HeroStat;
  className: string;
}) {
  const ref = useRef<HTMLParagraphElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.7 });
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView || prefersReducedMotion) {
      return;
    }

    const duration = 1600;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(stat.end * eased);

      if (progress < 1) {
        frame = window.requestAnimationFrame(tick);
      }
    };

    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [isInView, prefersReducedMotion, stat.end]);

  const formatted = useMemo(() => {
    const effectiveValue =
      prefersReducedMotion && isInView ? stat.end : displayValue;
    const value =
      stat.decimals > 0
        ? effectiveValue.toFixed(stat.decimals)
        : Math.round(effectiveValue).toString();
    return `${stat.prefix}${value}${stat.suffix}`;
  }, [
    displayValue,
    isInView,
    prefersReducedMotion,
    stat.decimals,
    stat.end,
    stat.prefix,
    stat.suffix,
  ]);

  return (
    <p ref={ref} className={className}>
      {formatted}
    </p>
  );
}
