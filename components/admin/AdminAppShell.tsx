"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { toast } from "sonner";
import { useLocalAuth } from "@/components/auth/useLocalAuth";
import { adminNavItems } from "./admin-data";

type AdminAppShellProps = {
  children: ReactNode;
};

const pageTitles: Record<string, string> = {
  "/admin/dashboard": "Dashboard",
  "/admin/properties": "Properties",
  "/admin/users": "Users",
  "/admin/realtors": "Realtors",
  "/admin/settings": "Settings",
};

export default function AdminAppShell({ children }: AdminAppShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { session, ready, logout } = useLocalAuth();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!ready) {
      return;
    }

    if (!session) {
      toast.error("Login first to access the admin workspace.");
      router.replace(`/auth/login?next=${encodeURIComponent(pathname)}`);
      return;
    }

    if (session.role !== "admin") {
      toast.error("This area is reserved for admin accounts.");
      router.replace(session.role === "realtor" ? "/realtor/dashboard" : "/user/dashboard");
    }
  }, [pathname, ready, router, session]);

  const pageTitle = useMemo(() => {
    const exactTitle = pageTitles[pathname];
    if (exactTitle) {
      return exactTitle;
    }

    const fallback = adminNavItems.find(
      (item) => pathname === item.href || pathname.startsWith(`${item.href}/`)
    );

    return fallback?.label || "Admin workspace";
  }, [pathname]);

  if (!ready || !session || session.role !== "admin") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[var(--background)] px-6">
        <div className="border border-[#d7dad9] bg-[#f2f4f3]/88 px-6 py-8 text-center shadow-[0_20px_50px_rgba(16,22,22,0.05)]">
          <p className="font-headline text-2xl font-bold tracking-[-0.04em] text-[#101616]">
            Loading admin workspace
          </p>
          <p className="mt-3 text-sm leading-7 text-[#52605d]">
            Preparing oversight, review tools, and platform controls.
          </p>
        </div>
      </div>
    );
  }

  const displayName = [session.firstName, session.lastName].filter(Boolean).join(" ");

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <div className="min-h-screen lg:pl-[19rem]">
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
                className="fixed inset-0 z-40 bg-[#101616]/40 lg:hidden"
              />
              <motion.aside
                initial={{ x: -320 }}
                animate={{ x: 0 }}
                exit={{ x: -320 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="fixed inset-y-0 left-0 z-50 w-[88vw] max-w-[19rem] border-r border-[#d7dad9] bg-[#eaf0ee] px-4 py-4 shadow-[0_24px_70px_rgba(16,22,22,0.16)] lg:hidden"
              >
                <SidebarContent
                  pathname={pathname}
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

        <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:block lg:w-[19rem] lg:border-r lg:border-[#d7dad9] lg:bg-[#eaf0ee]/96 lg:px-4 lg:py-4 lg:backdrop-blur-sm">
          <SidebarContent
            pathname={pathname}
            onNavigate={() => undefined}
            onLogout={() => {
              logout();
              toast.success("Signed out of the local test session.");
              router.replace("/auth/login");
            }}
          />
        </aside>

        <div className="min-h-screen">
          <header className="sticky top-0 z-20 border-b border-[#d7dad9] bg-[#f2f4f3]/92 px-4 py-4 backdrop-blur-sm sm:px-6">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  aria-label="Open navigation"
                  onClick={() => setOpen(true)}
                  className="inline-flex h-11 w-11 items-center justify-center border border-[#d7dad9] bg-white/78 text-[#101616] transition hover:bg-white lg:hidden"
                >
                  <span className="material-symbols-outlined text-[20px]">menu</span>
                </button>
                <div>
                  <p className="text-xs uppercase tracking-[0.28em] text-[#5c746c]">
                    Platform oversight
                  </p>
                  <p className="mt-1 font-headline text-xl font-bold tracking-[-0.04em] text-[#101616] sm:text-2xl">
                    {pageTitle}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="hidden border border-[#d7dad9] bg-white/78 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#0f5c50] sm:inline-flex">
                  Admin
                </span>
                <div className="flex items-center gap-3 border border-[#d7dad9] bg-white/78 px-2 py-2 sm:px-3">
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

          <main className="mx-auto max-w-[1340px] px-4 py-5 sm:px-6 sm:py-8">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}

type SidebarContentProps = {
  pathname: string;
  onNavigate: () => void;
  onLogout: () => void;
};

function SidebarContent({ pathname, onNavigate, onLogout }: SidebarContentProps) {
  return (
    <div className="flex h-full flex-col overflow-hidden border border-[#d7dad9] bg-[linear-gradient(180deg,rgba(255,255,255,0.5),rgba(234,240,238,0.96))] p-4 shadow-[0_18px_40px_rgba(16,22,22,0.06)]">
      <div className="border border-[#d7dad9] bg-white/62 p-4">
        <p className="text-[11px] uppercase tracking-[0.28em] text-[#5c746c]">
          Meridian
        </p>
        <Link
          href="/"
          onClick={onNavigate}
          className="font-headline mt-2 block text-2xl font-extrabold tracking-[-0.05em] text-[#101616]"
        >
          Admin desk
        </Link>
        <p className="mt-2 text-sm leading-6 text-[#66706e]">
          Control supply, people, and platform standards.
        </p>
      </div>

      <div className="mt-5">
        <p className="px-1 text-[11px] uppercase tracking-[0.28em] text-[#5c746c]">
          Navigation
        </p>
      </div>

      <nav className="mt-3 grid gap-2 overflow-y-auto pr-1">
        {adminNavItems.map((item, index) => {
          const active = pathname === item.href || pathname.startsWith(`${item.href}/`);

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
                    : "border-transparent text-[#52605d] hover:border-[#d7dad9] hover:bg-white/82 hover:text-[#101616]"
                }`}
              >
                <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            </motion.div>
          );
        })}
      </nav>

      <div className="mt-auto grid gap-3 border-t border-[#d7dad9] pt-5">
        <button
          type="button"
          onClick={onLogout}
          className="border border-[#d7dad9] bg-white/76 px-4 py-3 text-sm font-medium text-[#101616] transition hover:bg-white/92"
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
      className={`flex items-center justify-center bg-[#123b35] text-sm font-semibold text-white ${sizeClassName}`}
    >
      {firstName.trim().slice(0, 1).toUpperCase()}
    </div>
  );
}
