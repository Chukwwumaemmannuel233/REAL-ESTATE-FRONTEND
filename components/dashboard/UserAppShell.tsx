"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { toast } from "sonner";
import { userNavItems } from "./user-data";
import { useLocalAuth } from "@/components/auth/useLocalAuth";
import FloatingAiAssistant from "./FloatingAiAssistant";

type UserAppShellProps = {
  children: ReactNode;
};

const pageTitles: Record<string, string> = {
  "/user/dashboard": "Dashboard",
  "/user/listings": "Listings",
  "/user/markets": "Markets",
  "/user/saved": "Saved homes",
  "/user/inquiries": "Inquiries",
  "/user/messages": "Messages",
  "/user/profile": "Profile",
};

export default function UserAppShell({ children }: UserAppShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { session, ready, logout } = useLocalAuth();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!ready) {
      return;
    }

    if (!session) {
      toast.error("Login first to access the private user area.");
      router.replace(`/auth/login?next=${encodeURIComponent(pathname)}`);
    }
  }, [pathname, ready, router, session]);

  const pageTitle = useMemo(() => {
    const exactTitle = pageTitles[pathname];
    if (exactTitle) {
      return exactTitle;
    }

    const fallback = userNavItems.find(
      (item) => pathname === item.href || pathname.startsWith(`${item.href}/`)
    );

    return fallback?.label || "Client area";
  }, [pathname]);

  if (!ready || !session) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[var(--background)] px-6">
        <div className="rounded-[1.75rem] border border-[#d8ddd8] bg-[#fbf8f2]/80 px-6 py-8 text-center shadow-[0_20px_50px_rgba(16,22,22,0.05)]">
          <p className="font-headline text-2xl font-bold tracking-[-0.04em] text-[#101616]">
            Loading your workspace
          </p>
          <p className="mt-3 text-sm leading-7 text-[#52605d]">
            Preparing your local test session and dashboard access.
          </p>
        </div>
      </div>
    );
  }

  const displayName = [session.firstName, session.lastName].filter(Boolean).join(" ");
  const roleLabel = session.role === "realtor" ? "Realtor" : "Buyer";

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <div className="min-h-screen lg:pl-[18.5rem]">
        <AnimatePresence>
          {open ? (
            <>
              <motion.button
                type="button"
                aria-label="Close navigation"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setOpen(false)}
                className="fixed inset-0 z-40 bg-[#101616]/38 lg:hidden"
              />
              <motion.aside
                initial={{ x: -320 }}
                animate={{ x: 0 }}
                exit={{ x: -320 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="fixed inset-y-0 left-0 z-50 w-[88vw] max-w-[19rem] border-r border-[#d8ddd8] bg-[#f8f3eb] px-4 py-4 shadow-[0_24px_70px_rgba(16,22,22,0.16)] lg:hidden"
              >
                <SidebarContent
                  pathname={pathname}
                  onboardingCompleted={session.onboardingCompleted}
                  onNavigate={() => setOpen(false)}
                  onLogout={() => {
                    logout();
                    toast.success("Signed out of the local test session.");
                    router.replace("/auth/login");
                  }}
                />
              </motion.aside>
            </>
          ) : null}
        </AnimatePresence>

        <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:block lg:w-[18.5rem] lg:border-r lg:border-[#d8ddd8] lg:bg-[#f8f3eb]/96 lg:px-4 lg:py-4 lg:backdrop-blur-sm">
          <SidebarContent
            pathname={pathname}
            onboardingCompleted={session.onboardingCompleted}
            onNavigate={() => undefined}
            onLogout={() => {
              logout();
              toast.success("Signed out of the local test session.");
              router.replace("/auth/login");
            }}
          />
        </aside>

        <div className="min-h-screen">
          <header className="sticky top-0 z-20 border-b border-[#d8ddd8] bg-[#fbf8f2]/92 px-4 py-4 backdrop-blur-sm sm:px-6">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  aria-label="Open navigation"
                  onClick={() => setOpen(true)}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#d8ddd8] bg-white/70 text-[#101616] transition hover:bg-white lg:hidden"
                >
                  <span className="material-symbols-outlined text-[20px]">menu</span>
                </button>
                <div>
                  <p className="text-xs uppercase tracking-[0.28em] text-[#8b7f63]">
                    {roleLabel} workspace
                  </p>
                  <p className="mt-1 font-headline text-xl font-bold tracking-[-0.04em] text-[#101616] sm:text-2xl">
                    {pageTitle}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="hidden rounded-full border border-[#d8ddd8] bg-white/70 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#0f5c50] sm:inline-flex">
                  {roleLabel}
                </span>
                <div className="flex items-center gap-3 rounded-full border border-[#d8ddd8] bg-white/70 px-2 py-2 sm:px-3">
                  <Avatar
                    avatarUrl={session.avatarUrl}
                    firstName={session.firstName}
                    sizeClassName="h-10 w-10"
                  />
                  <div className="hidden sm:block">
                    <p className="text-sm font-semibold text-[#101616]">
                      {displayName || session.firstName}
                    </p>
                    <p className="text-xs text-[#66706e]">{session.email}</p>
                  </div>
                </div>
              </div>
            </div>
          </header>

          <main className="mx-auto max-w-[1320px] px-4 py-5 sm:px-6 sm:py-8">
            {children}
          </main>
        </div>
      </div>
      <FloatingAiAssistant />
    </div>
  );
}

type SidebarContentProps = {
  pathname: string;
  onboardingCompleted?: boolean;
  onNavigate: () => void;
  onLogout: () => void;
};

function SidebarContent({
  pathname,
  onboardingCompleted,
  onNavigate,
  onLogout,
}: SidebarContentProps) {
  return (
    <div className="flex h-full flex-col overflow-hidden border border-[#d8ddd8] bg-[linear-gradient(180deg,rgba(255,255,255,0.52),rgba(248,243,235,0.92))] p-4 shadow-[0_18px_40px_rgba(16,22,22,0.06)]">
      <div className="border border-[#d8ddd8] bg-white/64 p-4">
        <p className="text-[11px] uppercase tracking-[0.28em] text-[#8b7f63]">
          Meridian
        </p>
        <Link
          href="/"
          onClick={onNavigate}
          className="font-headline mt-2 block text-2xl font-extrabold tracking-[-0.05em] text-[#101616]"
        >
          Client desk
        </Link>
        <p className="mt-2 text-sm leading-6 text-[#66706e]">
          Everything saved, tracked, and ready to act on.
        </p>
      </div>

      <div className="mt-5">
        <p className="px-1 text-[11px] uppercase tracking-[0.28em] text-[#8b7f63]">
          Navigation
        </p>
      </div>

      <nav className="mt-3 grid gap-2 overflow-y-auto pr-1">
        {userNavItems.map((item, index) => {
          const active =
            pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <motion.div
              key={item.href}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35, delay: index * 0.04 }}
            >
              <Link
                href={item.href}
                onClick={onNavigate}
                className={`flex items-center gap-3 border px-4 py-3 text-sm transition ${
                  active
                    ? "border-[#123b35] bg-[#123b35] text-white shadow-[0_16px_36px_rgba(18,59,53,0.18)]"
                    : "border-transparent text-[#52605d] hover:border-[#d8ddd8] hover:bg-white/80 hover:text-[#101616]"
                }`}
              >
                <span className="material-symbols-outlined text-[20px]">
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </Link>
            </motion.div>
          );
        })}
      </nav>

      <div className="mt-auto grid gap-3 border-t border-[#d8ddd8] pt-5">
        {!onboardingCompleted ? (
          <Link
            href="/onboarding/buyer"
            onClick={onNavigate}
            className="inline-flex justify-center bg-[#0f5c50] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#0c4c42]"
          >
            Finish onboarding
          </Link>
        ) : null}
        <button
          type="button"
          onClick={onLogout}
          className="border border-[#d8ddd8] bg-white/72 px-4 py-3 text-sm font-medium text-[#101616] transition hover:bg-white/92"
        >
          Log out
        </button>
      </div>
    </div>
  );
}

type AvatarProps = {
  avatarUrl?: string;
  firstName: string;
  sizeClassName: string;
};

function Avatar({ avatarUrl, firstName, sizeClassName }: AvatarProps) {
  if (avatarUrl) {
    return (
      <div className={`relative overflow-hidden rounded-full ${sizeClassName}`}>
        <Image
          src={avatarUrl}
          alt={`${firstName} profile`}
          fill
          sizes="64px"
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`flex items-center justify-center rounded-full bg-[#123b35] text-sm font-semibold text-white ${sizeClassName}`}
    >
      {firstName.trim().slice(0, 1).toUpperCase()}
    </div>
  );
}
