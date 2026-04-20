"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type PublicHeaderProps = {
  theme?: "dark" | "light";
  compact?: boolean;
};

const navItems = [
  { href: "/listings", label: "Listings" },
  { href: "/markets", label: "Markets" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/book-call", label: "Book a Call" },
];

export default function PublicHeader({
  theme = "dark",
  compact = false,
}: PublicHeaderProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isDark = theme === "dark";

  const shellClass = isDark
    ? "border-white/15 bg-[#0b1513]/78 text-white"
    : "border-[#d8ddd8] bg-[#fbf8f2]/88 text-[#101616]";

  const mutedClass = isDark ? "text-white/65" : "text-[#60706b]";
  const activeClass = isDark
    ? "border-white/18 bg-white/12 text-white"
    : "border-[#d8ddd8] bg-white/88 text-[#101616]";
  const defaultLinkClass = isDark
    ? "border-transparent text-white/72 hover:border-white/12 hover:bg-white/8 hover:text-white"
    : "border-transparent text-[#60706b] hover:border-[#d8ddd8] hover:bg-white/75 hover:text-[#101616]";
  const ghostButtonClass = isDark
    ? "border-white/18 text-white hover:bg-white/8"
    : "border-[#d8ddd8] text-[#101616] hover:bg-black/4";
  const solidButtonClass = isDark
    ? "bg-white text-[#0b1513]"
    : "bg-[#0f5c50] text-white";

  return (
    <motion.header
      initial={{ opacity: 0, y: -18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className={`rounded-[1.5rem] border px-4 py-4 backdrop-blur-xl sm:px-5 md:px-6 ${shellClass} ${compact ? "" : ""}`}
    >
      <div className="flex items-center justify-between gap-4">
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
        >
          <Link
            href="/"
            className={`font-headline text-lg font-extrabold tracking-[-0.05em] sm:text-xl ${isDark ? "text-white" : "text-[#101616]"}`}
          >
            Meridian Estates
          </Link>
          <p className={`mt-1 hidden text-sm sm:block ${mutedClass}`}>
            Signature residences for modern living
          </p>
        </motion.div>

        <div className="hidden items-center gap-2 lg:flex">
          <nav className="flex items-center gap-2">
            {navItems.map((item, index) => {
              const isActive =
                pathname === item.href || pathname.startsWith(`${item.href}/`);

              return (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.35,
                    delay: 0.1 + index * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <Link
                    href={item.href}
                    className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                      isActive ? activeClass : defaultLinkClass
                    }`}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              );
            })}
          </nav>

          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
            className="ml-2 flex items-center gap-2"
          >
            <Link
              href="/auth/login"
              className={`rounded-full border px-4 py-2 text-sm font-medium transition ${ghostButtonClass}`}
            >
              Login
            </Link>
            <Link
              href="/auth/signup"
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${solidButtonClass}`}
            >
              Sign up
            </Link>
          </motion.div>
        </div>

        <motion.button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.35, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition lg:hidden ${ghostButtonClass}`}
        >
          <span className="material-symbols-outlined text-[20px]">
            {open ? "close" : "menu"}
          </span>
        </motion.button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 space-y-4 lg:hidden"
          >
            <nav className="grid gap-2">
              {navItems.map((item) => {
                const isActive =
                  pathname === item.href || pathname.startsWith(`${item.href}/`);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`rounded-[1.1rem] border px-4 py-3 text-sm font-medium transition ${
                      isActive ? activeClass : defaultLinkClass
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="grid gap-2 sm:grid-cols-2">
              <Link
                href="/auth/login"
                onClick={() => setOpen(false)}
                className={`rounded-[1.1rem] border px-4 py-3 text-center text-sm font-medium transition ${ghostButtonClass}`}
              >
                Login
              </Link>
              <Link
                href="/auth/signup"
                onClick={() => setOpen(false)}
                className={`rounded-[1.1rem] px-4 py-3 text-center text-sm font-medium transition ${solidButtonClass}`}
              >
                Sign up
              </Link>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
