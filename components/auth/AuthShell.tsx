"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { motion } from "framer-motion";
import MotionReveal from "@/components/home/MotionReveal";

type AuthVariant = "login" | "buyer-signup" | "realtor-signup";

type AuthShellProps = {
  eyebrow: string;
  title: string;
  description: string;
  alternateLabel: string;
  alternateHref: string;
  alternateText: string;
  children: ReactNode;
  variant?: AuthVariant;
};

const shellConfig: Record<
  AuthVariant,
  {
    backgroundImage: string;
    panelImage: string;
    overlay: string;
    frameBackground: string;
    formCard: string;
    formBadge: string;
    accentText: string;
    visualTitle: string;
    visualBody: string;
    statOneLabel: string;
    statOneValue: string;
    statTwoLabel: string;
    statTwoValue: string;
  }
> = {
  login: {
    backgroundImage:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCXqW_e3FlgSm_L46rKQGePCEhKJtZ2AWSKwyp3ORS5yLcXs_wNpa9eBQqilHcwUdmpaRW3DvYQLUl4PN5fEwNnYLrFJChT1T4scCfdG6b6mUidsepiQEfcSVtPoNwhtCnVgeriNYiUSkQ_bmoicdIpUxD_No0R0eIglDVr1WCFnmkSloi0h-amZbAtZBKV_2o5x8MVSOeE4uN2DYosyFBtpYGFHmtMPQ3sVVhvPagR_2uuvTCL4FRifHC7j_j9Xdz69YPAtq9cEfc",
    panelImage:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAbZGNLS1rIJHc9CDQmcBmcOHziCecoStu0Orm4jVgXO8gOATXngfsZGNqk3FEsJ65--D6_tbVqgdPVN0T0jFYP8n6R9t_-p2HEXMSI9JafKnE_ckL8GYWtyKRPb1nnj9fzl5_W4tFztjzRGB7DbHUb9PQ0dMcsA04hnCJg5tMaZqr0choLi31JCYzYPR4L9lVS85zMHfhDUsRQ2mlLK5UA7yW44EB5j9sDZwXOi4S_UePZrKdroYvumGeVU9U5__UmzQesUUhEN9g",
    overlay:
      "bg-[linear-gradient(180deg,rgba(247,243,236,0.88),rgba(244,239,231,0.95))]",
    frameBackground: "bg-[#fbf8f2]/72",
    formCard:
      "border-[#d8ddd8] bg-[linear-gradient(180deg,rgba(255,255,255,0.94),rgba(248,244,237,0.84))] shadow-[0_24px_80px_rgba(16,22,22,0.08)]",
    formBadge: "Login",
    accentText: "Private client access",
    visualTitle: "Return to your curated workspace",
    visualBody:
      "Everything from saved homes to verified inventory and inquiry tracking lives inside one quiet, premium dashboard.",
    statOneLabel: "Verified feeds",
    statOneValue: "24",
    statTwoLabel: "Saved homes",
    statTwoValue: "12",
  },
  "buyer-signup": {
    backgroundImage:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAEi8NagCYTA8RmUCVkz8d8A0MhimUoxjGTShVH-hXOd--jTnQZzzJvi5sbNslOHTit8wu2Lk0I7zUzrpFm1mYg_qSx_JDN81GXyMq0KPsphtZMzUA-_6mIQxkMwfnwP740B3ORki0irDpJ3wtjlDK4WuFSCCbTr27tJ9LbhKfh7OL3YZ4_Ov1stPIfutilL2g0n_HClfhgHZe_YzLpQRP8Ci7HQeYVHZB1CCQJqbZbk7EKRFjg2J3DCnGhyYRc1TbGDgsJTJM5JdY",
    panelImage:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD7kXcLGYFtzAfjSisEPd1rxbC4p8HSCdWBlICYdQnm32OLG5YNVc1c8qQi5BqbfDtrmugi5wcLDqn8uPIEftLSW0tt5J09jNq7ZXdY5rvNXn0UqHePEWYViIEB6oS_ynpBo0s7AsYm88aF5kohtFPCDoaFd8nyK24HeSpkoxr4iU1xkwG3n-91wfvwAMxNdtsUpojhav_RdeqZZN5hnfMrTkScs9tX3wI-uP65hG4jGJpeA2q8OqFZv0xpqa2tKLl8447_L_OYAos",
    overlay:
      "bg-[linear-gradient(180deg,rgba(250,248,244,0.86),rgba(245,240,232,0.95))]",
    frameBackground: "bg-[#fbf6ef]/74",
    formCard:
      "border-[#d8ddd8] bg-[linear-gradient(180deg,rgba(255,255,255,0.94),rgba(252,248,242,0.82))] shadow-[0_28px_100px_rgba(16,22,22,0.09)]",
    formBadge: "Buyer",
    accentText: "Buyer onboarding",
    visualTitle: "Start with trust, then open the market",
    visualBody:
      "We begin with a lighter buyer setup, then move into identity, location-aware access, and your first dashboard path.",
    statOneLabel: "Local access",
    statOneValue: "Step 1",
    statTwoLabel: "Next stage",
    statTwoValue: "Verify",
  },
  "realtor-signup": {
    backgroundImage:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAEi8NagCYTA8RmUCVkz8d8A0MhimUoxjGTShVH-hXOd--jTnQZzzJvi5sbNslOHTit8wu2Lk0I7zUzrpFm1mYg_qSx_JDN81GXyMq0KPsphtZMzUA-_6mIQxkMwfnwP740B3ORki0irDpJ3wtjlDK4WuFSCCbTr27tJ9LbhKfh7OL3YZ4_Ov1stPIfutilL2g0n_HClfhgHZe_YzLpQRP8Ci7HQeYVHZB1CCQJqbZbk7EKRFjg2J3DCnGhyYRc1TbGDgsJTJM5JdY",
    panelImage:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAbZGNLS1rIJHc9CDQmcBmcOHziCecoStu0Orm4jVgXO8gOATXngfsZGNqk3FEsJ65--D6_tbVqgdPVN0T0jFYP8n6R9t_-p2HEXMSI9JafKnE_ckL8GYWtyKRPb1nnj9fzl5_W4tFztjzRGB7DbHUb9PQ0dMcsA04hnCJg5tMaZqr0choLi31JCYzYPR4L9lVS85zMHfhDUsRQ2mlLK5UA7yW44EB5j9sDZwXOi4S_UePZrKdroYvumGeVU9U5__UmzQesUUhEN9g",
    overlay:
      "bg-[linear-gradient(180deg,rgba(246,242,235,0.88),rgba(239,233,223,0.95))]",
    frameBackground: "bg-[#f8f3eb]/74",
    formCard:
      "border-[#d6d1c7] bg-[linear-gradient(180deg,rgba(255,255,255,0.92),rgba(250,244,236,0.8))] shadow-[0_28px_100px_rgba(16,22,22,0.09)]",
    formBadge: "Realtor",
    accentText: "Realtor onboarding",
    visualTitle: "A stronger entry for agents and brokerages",
    visualBody:
      "Set your agency identity, country reach, and service market before we unlock your business-facing tools and property workflow.",
    statOneLabel: "Market scope",
    statOneValue: "Global",
    statTwoLabel: "Business setup",
    statTwoValue: "Ready",
  },
};

export default function AuthShell({
  eyebrow,
  title,
  description,
  alternateLabel,
  alternateHref,
  alternateText,
  children,
  variant = "login",
}: AuthShellProps) {
  const config = shellConfig[variant];

  return (
    <main className="relative min-h-screen overflow-hidden bg-[var(--background)] px-4 py-4 sm:px-6 sm:py-6">
      <div className="absolute inset-0">
        <motion.div
          animate={{ scale: [1, 1.04, 1], x: [0, -12, 0], y: [0, 10, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <Image
            src={config.backgroundImage}
            alt="Luxury property background"
            fill
            sizes="100vw"
            className="object-cover opacity-16"
          />
        </motion.div>
        <div className={`absolute inset-0 ${config.overlay}`} />
        <motion.div
          animate={{ x: [0, 18, 0], y: [0, -14, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -left-12 top-10 h-56 w-56 rounded-full bg-[#0f5c50]/10 blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -16, 0], y: [0, 18, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut", delay: 0.7 }}
          className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-[#c9a646]/12 blur-3xl"
        />
      </div>

      <MotionReveal
        className={`relative mx-auto grid min-h-[calc(100vh-2rem)] max-w-7xl overflow-hidden border border-[#d8ddd8] ${config.frameBackground} shadow-[0_40px_120px_rgba(16,22,22,0.08)] backdrop-blur-sm lg:grid-cols-[0.95fr_1.05fr]`}
      >
        <section className="relative hidden overflow-hidden lg:block">
          <motion.div
            animate={{ scale: [1, 1.05, 1], x: [0, -8, 0], y: [0, 6, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <Image
              src={config.panelImage}
              alt="Premium real estate visual"
              fill
              sizes="50vw"
              className="object-cover"
            />
          </motion.div>
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,18,16,0.18),rgba(10,18,16,0.78))]" />

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-x-8 top-8 border border-white/18 bg-black/20 p-6 backdrop-blur-md"
          >
            <Link
              href="/"
              className="font-headline text-2xl font-extrabold tracking-[-0.05em] text-white"
            >
              Meridian Estates
            </Link>
            <p className="mt-2 max-w-md text-sm leading-7 text-white/74">
              Curated platform access for serious buyers, private clients, and trusted brokerages.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-x-8 bottom-8 space-y-4"
          >
            <div className="border border-white/18 bg-white/8 p-6 backdrop-blur-md">
              <p className="text-xs uppercase tracking-[0.28em] text-[#f2df98]">
                {config.accentText}
              </p>
              <p className="font-headline mt-3 text-4xl font-bold tracking-[-0.05em] text-white">
                {config.visualTitle}
              </p>
              <p className="mt-3 max-w-md text-sm leading-7 text-white/76">
                {config.visualBody}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                className="border border-white/15 bg-white/10 p-4 text-white backdrop-blur-md"
              >
                <p className="text-xs uppercase tracking-[0.24em] text-white/58">
                  {config.statOneLabel}
                </p>
                <p className="mt-2 font-headline text-2xl font-bold">
                  {config.statOneValue}
                </p>
              </motion.div>
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
                className="border border-white/15 bg-white/10 p-4 text-white backdrop-blur-md"
              >
                <p className="text-xs uppercase tracking-[0.24em] text-white/58">
                  {config.statTwoLabel}
                </p>
                <p className="mt-2 font-headline text-2xl font-bold">
                  {config.statTwoValue}
                </p>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, -8, 0], x: [0, 6, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute right-8 top-32 max-w-[15rem] border border-white/16 bg-white/10 p-4 text-white backdrop-blur-md"
          >
            <p className="text-xs uppercase tracking-[0.24em] text-white/56">
              Live access
            </p>
            <p className="mt-2 text-sm font-semibold">
              Premium onboarding with calm motion, strong visuals, and a cleaner form path.
            </p>
          </motion.div>
        </section>

        <section className="flex items-center justify-center p-5 sm:p-8 lg:p-12">
          <div className="w-full max-w-md">
            <Link
              href="/"
              className="font-headline text-xl font-extrabold tracking-[-0.05em] text-[#101616] lg:hidden"
            >
              Meridian Estates
            </Link>

            <div className="mt-6 space-y-4 lg:hidden">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="relative overflow-hidden border border-[#d8ddd8] bg-[#101616] shadow-[0_24px_70px_rgba(16,22,22,0.18)]"
              >
                <motion.div
                  animate={{ scale: [1, 1.04, 1], x: [0, -8, 0], y: [0, 6, 0] }}
                  transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute inset-0"
                >
                  <Image
                    src={config.panelImage}
                    alt="Premium real estate visual"
                    fill
                    sizes="100vw"
                    className="object-cover"
                  />
                </motion.div>
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,18,16,0.16),rgba(10,18,16,0.82))]" />
                <div className="relative p-5 text-white">
                  <p className="text-xs uppercase tracking-[0.24em] text-[#f2df98]">
                    {config.accentText}
                  </p>
                  <h2 className="font-headline mt-3 text-2xl font-bold tracking-[-0.05em]">
                    {config.visualTitle}
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-white/76">
                    {config.visualBody}
                  </p>

                  <div className="mt-5 grid grid-cols-2 gap-3">
                    <div className="border border-white/14 bg-white/10 p-3 backdrop-blur-md">
                      <p className="text-[11px] uppercase tracking-[0.22em] text-white/56">
                        {config.statOneLabel}
                      </p>
                      <p className="mt-2 font-headline text-xl font-bold">
                        {config.statOneValue}
                      </p>
                    </div>
                    <div className="border border-white/14 bg-white/10 p-3 backdrop-blur-md">
                      <p className="text-[11px] uppercase tracking-[0.22em] text-white/56">
                        {config.statTwoLabel}
                      </p>
                      <p className="mt-2 font-headline text-xl font-bold">
                        {config.statTwoValue}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className={`relative mt-6 border p-6 backdrop-blur-sm sm:p-8 ${config.formCard}`}
            >
              <div className="pointer-events-none absolute inset-x-6 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(15,92,80,0.34),transparent)]" />
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.28em] text-[#8b7f63]">
                    {eyebrow}
                  </p>
                  <h1 className="font-headline mt-3 text-3xl font-bold tracking-[-0.05em] text-[#101616] sm:text-4xl">
                    {title}
                  </h1>
                </div>
                <div className="hidden border border-[#d8ddd8] bg-white/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0f5c50] sm:inline-flex">
                  {config.formBadge}
                </div>
              </div>

              <p className="mt-3 text-sm leading-7 text-[#66706e]">
                {description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                <span className="border border-[#d8ddd8] bg-white/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0f5c50]">
                  Secure access
                </span>
                <span className="border border-[#d8ddd8] bg-white/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8b7f63]">
                  Guided flow
                </span>
              </div>

              <div className="mt-8">{children}</div>

              <div className="mt-6 text-sm text-[#66706e]">
                {alternateText}{" "}
                <Link
                  href={alternateHref}
                  className="font-semibold text-[#0f5c50] hover:underline"
                >
                  {alternateLabel}
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </MotionReveal>
    </main>
  );
}
