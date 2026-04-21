"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import AuthShell from "./AuthShell";
import { setLocalSession } from "@/lib/auth/local-session";
import { Suspense } from "react";

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  const next = searchParams.get("next") || "/user/dashboard";

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      toast.error("Enter your email and password to continue.");
      return;
    }

    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 900));

    setLocalSession({
      email,
      firstName: email.split("@")[0] || "Client",
      role: "buyer",
      identityVerified: false,
      accessLevel: "local",
      onboardingCompleted: false,
    });

    toast.success("Login successful. Redirecting to your workspace.");
    router.push(next);
  };

  return (
     <Suspense fallback={<div>Loading...</div>}>
    <AuthShell
      variant="login"
      eyebrow="Welcome back"
      title="Login to your private account"
      description="Access your saved homes, client dashboard, private listings, and inquiry history."
      alternateText="Don't have an account?"
      alternateLabel="Create one"
      alternateHref="/auth/signup"
    >
      <form
        className="space-y-4"
        onSubmit={(event) => {
          event.preventDefault();
          handleLogin();
        }}
      >
        <button
          type="button"
          disabled={isGoogleLoading || isSubmitting}
          onClick={async () => {
            setIsGoogleLoading(true);
            await new Promise((resolve) => setTimeout(resolve, 800));
            toast.info("Google login will be connected when backend auth is ready.");
            setIsGoogleLoading(false);
          }}
          className="flex w-full items-center justify-center gap-3 rounded-2xl border border-[#d8ddd8] bg-[#fcfaf6] px-4 py-3 text-sm font-medium text-[#101616] transition hover:bg-[#f7f2ea]"
        >
          {isGoogleLoading ? (
            <span className="material-symbols-outlined animate-spin text-[18px]">
              progress_activity
            </span>
          ) : (
            <span className="text-base">G</span>
          )}
          {isGoogleLoading ? "Checking Google login" : "Continue with Google"}
        </button>

        <div className="flex items-center gap-3">
          <div className="h-px flex-1 bg-[#d8ddd8]" />
          <span className="text-xs uppercase tracking-[0.24em] text-[#8b7f63]">
            Or
          </span>
          <div className="h-px flex-1 bg-[#d8ddd8]" />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-[#101616]" htmlFor="email">
            Email address
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-2xl border border-[#d8ddd8] bg-[#fcfaf6] px-4 py-3 text-sm text-[#101616] outline-none transition focus:border-[#0f5c50]"
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between gap-4">
            <label className="text-sm font-medium text-[#101616]" htmlFor="password">
              Password
            </label>
            <Link
              href="/auth/help"
              className="text-xs font-medium text-[#0f5c50] hover:underline"
            >
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter your password"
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
          disabled={isSubmitting || isGoogleLoading}
          className="w-full rounded-2xl bg-[#0f5c50] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0c4c42]"
        >
          {isSubmitting ? "Logging in..." : "Login"}
        </button>
        <Link
          href="/auth/help"
          className="inline-flex text-xs font-medium text-[#0f5c50] hover:underline"
        >
          Need help accessing your account?
        </Link>
        <Link
          href="/auth/admin-login"
          className="inline-flex text-xs font-medium text-[#7b5c24] hover:underline"
        >
          Admin login
        </Link>
        <p className="text-xs leading-6 text-[#66706e]">
          Temporary local login is active for testing until backend auth is connected.
        </p>
      </form>
    </AuthShell>
    </Suspense>
  );
}
