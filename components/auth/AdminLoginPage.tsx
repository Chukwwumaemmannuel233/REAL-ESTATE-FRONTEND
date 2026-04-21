"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import AuthShell from "./AuthShell";
import { setLocalSession } from "@/lib/auth/local-session";
import { Suspense } from "react";


export default function AdminLoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const next = searchParams.get("next") || "/admin/dashboard";

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      toast.error("Enter your admin email and password to continue.");
      return;
    }

    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 900));

    setLocalSession({
      email,
      firstName: email.split("@")[0] || "Admin",
      role: "admin",
      identityVerified: true,
      accessLevel: "expanded",
      onboardingCompleted: true,
    });

    toast.success("Admin login successful. Redirecting to the control room.");
    router.push(next);
  };

  return (
     <Suspense fallback={<div>Loading...</div>}>
    <AuthShell
      variant="login"
      eyebrow="Admin access"
      title="Login to the admin control room"
      description="Use this temporary admin entry to access platform oversight, moderation, and management pages while backend auth is still being built."
      alternateText="Need the regular client login?"
      alternateLabel="Open user login"
      alternateHref="/auth/login"
    >
      <form
        className="space-y-4"
        onSubmit={(event) => {
          event.preventDefault();
          handleLogin();
        }}
      >
        <div className="rounded-2xl border border-[#d8ddd8] bg-[#fcfaf6] p-4 text-sm leading-7 text-[#66706e]">
          Temporary admin test access is active. Any email and password will log
          you into the local admin session until backend auth is connected.
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-[#101616]" htmlFor="adminEmail">
            Admin email address
          </label>
          <input
            id="adminEmail"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="admin@example.com"
            className="w-full rounded-2xl border border-[#d8ddd8] bg-[#fcfaf6] px-4 py-3 text-sm text-[#101616] outline-none transition focus:border-[#0f5c50]"
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between gap-4">
            <label className="text-sm font-medium text-[#101616]" htmlFor="adminPassword">
              Password
            </label>
            <Link
              href="/auth/help"
              className="text-xs font-medium text-[#0f5c50] hover:underline"
            >
              Need help?
            </Link>
          </div>
          <div className="relative">
            <input
              id="adminPassword"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter your admin password"
              className="w-full rounded-2xl border border-[#d8ddd8] bg-[#fcfaf6] px-4 py-3 pr-14 text-sm text-[#101616] outline-none transition focus:border-[#0f5c50]"
            />
            <button
              type="button"
              aria-label={showPassword ? "Hide password" : "Show password"}
              onClick={() => setShowPassword((value) => !value)}
              className="absolute inset-y-0 right-0 flex items-center px-4 text-[#66706e] transition hover:text-[#101616]"
            >
              <span className="material-symbols-outlined text-[20px]">
                {showPassword ? "visibility_off" : "visibility"}
              </span>
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-2xl bg-[#0f5c50] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0c4c42]"
        >
          {isSubmitting ? "Logging in..." : "Login as admin"}
        </button>

        <p className="text-xs leading-6 text-[#66706e]">
          After login, you will be sent to <span className="font-semibold">/admin/dashboard</span>.
        </p>
      </form>
    </AuthShell>
    </Suspense>
  );
}
