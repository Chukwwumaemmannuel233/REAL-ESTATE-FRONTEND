"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import MotionReveal from "./MotionReveal";
import AuthGateLink from "@/components/shared/AuthGateLink";
import PublicFooter from "@/components/shared/PublicFooter";
import { clientReviews } from "./home-data";

export default function ClosingSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const activeReview = clientReviews[activeIndex];

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % clientReviews.length);
    }, 4200);

    return () => window.clearInterval(timer);
  }, [prefersReducedMotion]);

  const fallbackAvatar =
    activeReview.gender === "female" ? "/avatar-female.svg" : "/avatar-male.svg";

  return (
    <section className="px-4 pb-12 sm:px-6 sm:pb-16">
      <div className="mx-auto max-w-7xl space-y-6">
        <MotionReveal
          direction="left"
          className="grid gap-4 sm:gap-6 lg:grid-cols-[0.8fr_1.2fr]"
        >
          <div className="rounded-[2rem] border border-[#d8ddd8] bg-[#fbf8f2]/70 p-5 shadow-[0_24px_80px_rgba(16,22,22,0.05)] backdrop-blur-sm sm:p-7">
            <div className="flex items-center justify-between gap-4">
              <p className="text-xs font-medium uppercase tracking-[0.28em] text-[#8b7f63] sm:text-sm">
                Client perspective
              </p>
              <span className="rounded-full border border-[#d8ddd8] bg-white/70 px-3 py-1 text-xs font-medium text-[#52605d]">
                {activeIndex + 1}/{clientReviews.length}
              </span>
            </div>

            <div className="relative mt-4 min-h-[19rem] overflow-hidden sm:min-h-[17rem]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeReview.name}
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 32 }}
                  animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, x: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: -32 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 flex flex-col justify-between gap-5"
                >
                  <p className="font-headline pr-2 text-2xl font-bold tracking-[-0.05em] text-[#101616] [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:2] overflow-hidden sm:text-3xl">
                    &ldquo;{activeReview.quote}&rdquo;
                  </p>
                  <p className="text-xs leading-7 text-[#626b69] sm:text-sm">
                    Meridian Estates filtered the market down to homes that actually
                    matched taste, investment goals, and pace of life without the
                    usual property noise.
                  </p>
                  <div className="flex items-center gap-4 pr-2">
                    <Image
                      src={activeReview.image || fallbackAvatar}
                      alt={activeReview.name}
                      width={56}
                      height={56}
                      className="rounded-full object-cover"
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[#101616]">
                        {activeReview.name}
                      </p>
                      <p className="text-xs leading-6 text-[#6b7472] [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:2] overflow-hidden sm:text-sm">
                        {activeReview.role}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/15 bg-[linear-gradient(135deg,#0f5c50,#111917)] p-6 text-white sm:p-8 md:p-10">
            <p className="text-xs font-medium uppercase tracking-[0.28em] text-[#d9cb95] sm:text-sm">
              Let&apos;s build your shortlist
            </p>
            <h2 className="font-headline mt-4 max-w-2xl text-3xl font-bold tracking-[-0.05em] sm:text-4xl md:text-5xl">
              A sharper, more modern real-estate experience starts here.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/72 md:text-base">
              Whether you are buying, selling, or repositioning a landmark
              property, we can shape the story and strategy around it.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/book-call"
                className="rounded-full bg-[#d4af37] px-6 py-3 text-sm font-semibold text-[#0f1715] transition hover:-translate-y-0.5"
              >
                Schedule a strategy call
              </Link>
              <AuthGateLink
                target="/portfolio"
                className="rounded-full border border-white/22 px-6 py-3 text-sm font-semibold text-white/90 transition hover:bg-white/10"
              >
                View current portfolio
              </AuthGateLink>
            </div>
          </div>
        </MotionReveal>

        <PublicFooter />
      </div>
    </section>
  );
}
