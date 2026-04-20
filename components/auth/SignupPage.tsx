"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { toast } from "sonner";
import AuthShell from "./AuthShell";
import {
  countryOptions,
  fetchCountryOptions,
  getCountryByCode,
  type CountryOption,
} from "./auth-data";
import { setLocalSession } from "@/lib/auth/local-session";

type Role = "buyer" | "realtor" | null;

export default function SignupPage() {
  const router = useRouter();
  const [role, setRole] = useState<Role>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agencyName, setAgencyName] = useState("");
  const [licenseNumber, setLicenseNumber] = useState("");
  const [realtorCountry, setRealtorCountry] = useState("NG");
  const [serviceMarket, setServiceMarket] = useState("Worldwide");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [portfolioUrl, setPortfolioUrl] = useState("");
  const [countryChoices, setCountryChoices] = useState<CountryOption[]>([...countryOptions]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  const selectedCountry = useMemo(
    () =>
      countryChoices.find((country) => country.code === realtorCountry) ??
      getCountryByCode(realtorCountry) ??
      countryOptions[0],
    [countryChoices, realtorCountry]
  );

  useEffect(() => {
    let active = true;

    const loadCountries = async () => {
      try {
        const fetchedCountries = await fetchCountryOptions();

        if (active && fetchedCountries.length > 0) {
          setCountryChoices(fetchedCountries);
        }
      } catch {
        if (active) {
          setCountryChoices([...countryOptions]);
        }
      }
    };

    void loadCountries();

    return () => {
      active = false;
    };
  }, []);

  const roleCopy = useMemo(() => {
    if (role === "realtor") {
      return {
        title: "Realtor onboarding",
        text: "Tell us about your agency so we can prepare the right business tools and listing workflow.",
        shellTitle: "Build your brokerage access",
        shellDescription:
          "Open a realtor account to set your business identity, market reach, and future listing workflow.",
        shellVariant: "realtor-signup" as const,
      };
    }

    return {
      title: "Buyer onboarding",
      text: "Create your account first. Location-aware inventory and broader search access can open after verification.",
      shellTitle: "Open your buyer account",
      shellDescription:
        "Create an account to save homes, request private access, and move into a calmer verification flow.",
      shellVariant: "buyer-signup" as const,
    };
  }, [role]);

  const handleSignup = async () => {
    if (!role) {
      toast.error("Choose an account type first.");
      return;
    }

    if (!firstName.trim() || !email.trim() || !password.trim()) {
      toast.error("Complete the required fields to continue.");
      return;
    }

    if (role === "buyer" && password !== confirmPassword) {
      toast.error("Your repeated password does not match.");
      return;
    }

    if (role === "realtor") {
      if (!agencyName.trim() || !licenseNumber.trim() || !phoneNumber.trim()) {
        toast.error("Add your agency, license, and business phone to continue.");
        return;
      }

      if (!serviceMarket) {
        toast.error("Choose the market you serve.");
        return;
      }
    }

    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 900));

    setLocalSession({
      email,
      firstName,
      lastName,
      role,
      identityVerified: false,
      accessLevel: "local",
      onboardingCompleted: role === "buyer" ? false : true,
    });

    toast.success(
      role === "buyer"
        ? "Buyer account created. Continue into onboarding."
        : "Realtor account created. Redirecting to your dashboard."
    );

    router.push(role === "buyer" ? "/onboarding/buyer" : "/realtor/dashboard");
  };

  if (role === null) {
    return (
      <main className="relative min-h-screen overflow-hidden bg-[var(--background)] px-4 py-4 sm:px-6 sm:py-6">
        <div className="absolute inset-0">
          <motion.div
            animate={{ scale: [1, 1.04, 1], x: [0, -10, 0], y: [0, 8, 0] }}
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAEi8NagCYTA8RmUCVkz8d8A0MhimUoxjGTShVH-hXOd--jTnQZzzJvi5sbNslOHTit8wu2Lk0I7zUzrpFm1mYg_qSx_JDN81GXyMq0KPsphtZMzUA-_6mIQxkMwfnwP740B3ORki0irDpJ3wtjlDK4WuFSCCbTr27tJ9LbhKfh7OL3YZ4_Ov1stPIfutilL2g0n_HClfhgHZe_YzLpQRP8Ci7HQeYVHZB1CCQJqbZbk7EKRFjg2J3DCnGhyYRc1TbGDgsJTJM5JdY"
              alt="Soft real estate background"
              fill
              sizes="100vw"
              className="object-cover opacity-10"
            />
          </motion.div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(15,92,80,0.12),transparent_42%),linear-gradient(180deg,rgba(250,248,244,0.96),rgba(244,240,234,0.98))]" />
        </div>

        <div className="relative mx-auto flex min-h-[calc(100vh-2rem)] max-w-7xl items-center">
          <div className="w-full rounded-[2rem] border border-[#d8ddd8] bg-[#fbf8f2]/85 p-5 shadow-[0_40px_120px_rgba(16,22,22,0.08)] backdrop-blur-sm sm:p-8 lg:p-12">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <Link
                  href="/"
                  className="font-headline text-2xl font-extrabold tracking-[-0.05em] text-[#101616]"
                >
                  Meridian Estates
                </Link>
                <p className="mt-2 text-sm leading-7 text-[#66706e]">
                  Choose the access path that matches how you will use the platform.
                </p>
              </div>
              <p className="text-sm text-[#66706e]">
                Already have an account?{" "}
                <Link href="/auth/login" className="font-semibold text-[#0f5c50] hover:underline">
                  Login
                </Link>
              </p>
            </div>

            <div className="mt-8 text-center sm:mt-10">
              <p className="text-xs font-medium uppercase tracking-[0.28em] text-[#8b7f63]">
                Create access
              </p>
              <h1 className="font-headline mt-3 text-4xl font-bold tracking-[-0.05em] text-[#101616] sm:text-5xl">
                Choose your account type
              </h1>
              <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#66706e] sm:text-base">
                Buyer and realtor accounts open different onboarding paths. Start
                with the role that best fits you now.
              </p>
            </div>

            <div className="mt-8 grid gap-4 lg:mt-10 lg:grid-cols-2 lg:gap-6">
              <motion.button
                type="button"
                initial={{ opacity: 0, x: -28, y: 12 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => {
                  toast.success("Buyer path selected. Continue to create your account.");
                  setRole("buyer");
                }}
                className="group rounded-[1.75rem] border border-[#d8ddd8] bg-white/65 p-5 text-left shadow-[0_24px_60px_rgba(16,22,22,0.04)] transition hover:-translate-y-1 hover:border-[#0f5c50] hover:bg-white/88 sm:p-6"
              >
                <div className="flex items-center justify-between gap-4">
                  <p className="font-headline text-2xl font-bold tracking-[-0.04em] text-[#101616]">
                    Buyer / User
                  </p>
                  <span className="material-symbols-outlined text-[#0f5c50] transition group-hover:translate-x-1">
                    arrow_forward
                  </span>
                </div>
                <p className="mt-4 text-sm leading-7 text-[#66706e]">
                  For clients who want to verify identity, access homes around
                  their current location, save properties, and manage inquiries.
                </p>
                <div className="mt-6 space-y-2 text-sm text-[#101616]">
                  <p>Identity-first access</p>
                  <p>Saved homes and private dashboard</p>
                  <p>Location-aware listings after signup</p>
                </div>
              </motion.button>

              <motion.button
                type="button"
                initial={{ opacity: 0, x: 28, y: 12 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.06 }}
                onClick={() => {
                  toast.success("Realtor path selected. Business onboarding is ready.");
                  setRole("realtor");
                }}
                className="group rounded-[1.75rem] border border-[#d8ddd8] bg-[linear-gradient(180deg,rgba(15,92,80,0.08),rgba(255,255,255,0.7))] p-5 text-left shadow-[0_24px_60px_rgba(16,22,22,0.04)] transition hover:-translate-y-1 hover:border-[#0f5c50] hover:bg-[linear-gradient(180deg,rgba(15,92,80,0.12),rgba(255,255,255,0.9))] sm:p-6"
              >
                <div className="flex items-center justify-between gap-4">
                  <p className="font-headline text-2xl font-bold tracking-[-0.04em] text-[#101616]">
                    Realtor
                  </p>
                  <span className="material-symbols-outlined text-[#0f5c50] transition group-hover:translate-x-1">
                    arrow_forward
                  </span>
                </div>
                <p className="mt-4 text-sm leading-7 text-[#66706e]">
                  For agents and brokerages that need stronger onboarding,
                  company details, listing access, and business-ready tools.
                </p>
                <div className="mt-6 space-y-2 text-sm text-[#101616]">
                  <p>Agency and license details</p>
                  <p>Service market and business contact</p>
                  <p>Future portfolio and lead-management tools</p>
                </div>
              </motion.button>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <AuthShell
      variant={roleCopy.shellVariant}
      eyebrow="Create access"
      title={roleCopy.shellTitle}
      description={roleCopy.shellDescription}
      alternateText="Already have an account?"
      alternateLabel="Login"
      alternateHref="/auth/login"
    >
      <form
        className="space-y-4"
        onSubmit={(event) => {
          event.preventDefault();
          handleSignup();
        }}
      >
        <button
          type="button"
          disabled={isGoogleLoading || isSubmitting}
          onClick={async () => {
            setIsGoogleLoading(true);
            await new Promise((resolve) => setTimeout(resolve, 800));
            toast.info("Google signup will be connected when backend auth is ready.");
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
          {isGoogleLoading ? "Checking Google signup" : "Continue with Google"}
        </button>

        <div className="flex items-center gap-3">
          <div className="h-px flex-1 bg-[#d8ddd8]" />
          <span className="text-xs uppercase tracking-[0.24em] text-[#8b7f63]">
            Or
          </span>
          <div className="h-px flex-1 bg-[#d8ddd8]" />
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={role}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-4"
          >
            <div className="rounded-[1.5rem] border border-[#d8ddd8] bg-[#fcfaf6] p-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-[#101616]">
                    {roleCopy.title}
                  </p>
                  <p className="mt-1 text-sm leading-7 text-[#66706e]">
                    {roleCopy.text}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setRole(null)}
                  className="text-xs font-medium text-[#0f5c50] hover:underline"
                >
                  Change
                </button>
              </div>
            </div>

            <input type="hidden" name="role" value={role} />

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium text-[#101616]" htmlFor="firstName">
                  First name
                </label>
                <input
                  id="firstName"
                  type="text"
                  value={firstName}
                  onChange={(event) => setFirstName(event.target.value)}
                  placeholder="First name"
                  className="w-full rounded-2xl border border-[#d8ddd8] bg-[#fcfaf6] px-4 py-3 text-sm text-[#101616] outline-none transition focus:border-[#0f5c50]"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-[#101616]" htmlFor="lastName">
                  Last name
                </label>
                <input
                  id="lastName"
                  type="text"
                  value={lastName}
                  onChange={(event) => setLastName(event.target.value)}
                  placeholder="Last name"
                  className="w-full rounded-2xl border border-[#d8ddd8] bg-[#fcfaf6] px-4 py-3 text-sm text-[#101616] outline-none transition focus:border-[#0f5c50]"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-[#101616]" htmlFor="signupEmail">
                Email address
              </label>
              <input
                id="signupEmail"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-2xl border border-[#d8ddd8] bg-[#fcfaf6] px-4 py-3 text-sm text-[#101616] outline-none transition focus:border-[#0f5c50]"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-[#101616]" htmlFor="signupPassword">
                Password
              </label>
              <div className="relative">
                <input
                  id="signupPassword"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Create a password"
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

            {role === "buyer" ? (
              <div className="space-y-2">
                <label className="text-sm font-medium text-[#101616]" htmlFor="confirmPassword">
                  Repeat password
                </label>
                <div className="relative">
                  <input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(event) => setConfirmPassword(event.target.value)}
                    placeholder="Repeat your password"
                    className="w-full rounded-2xl border border-[#d8ddd8] bg-[#fcfaf6] px-4 py-3 pr-14 text-sm text-[#101616] outline-none transition focus:border-[#0f5c50]"
                  />
                  <button
                    type="button"
                    aria-label={
                      showConfirmPassword ? "Hide repeated password" : "Show repeated password"
                    }
                    onClick={() => setShowConfirmPassword((value) => !value)}
                    className="absolute inset-y-0 right-0 flex items-center px-4 text-[#66706e] transition hover:text-[#101616]"
                  >
                    <span className="material-symbols-outlined text-[20px]">
                      {showConfirmPassword ? "visibility_off" : "visibility"}
                    </span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid gap-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#101616]" htmlFor="agencyName">
                      Agency name
                    </label>
                    <input
                      id="agencyName"
                      type="text"
                      value={agencyName}
                      onChange={(event) => setAgencyName(event.target.value)}
                      placeholder="Your company or brokerage"
                      className="w-full rounded-2xl border border-[#d8ddd8] bg-[#fcfaf6] px-4 py-3 text-sm text-[#101616] outline-none transition focus:border-[#0f5c50]"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#101616]" htmlFor="licenseNumber">
                      License number
                    </label>
                    <input
                      id="licenseNumber"
                      type="text"
                      value={licenseNumber}
                      onChange={(event) => setLicenseNumber(event.target.value)}
                      placeholder="License or registration ID"
                      className="w-full rounded-2xl border border-[#d8ddd8] bg-[#fcfaf6] px-4 py-3 text-sm text-[#101616] outline-none transition focus:border-[#0f5c50]"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#101616]" htmlFor="realtorCountry">
                      Country
                    </label>
                    <select
                      id="realtorCountry"
                      value={realtorCountry}
                      onChange={(event) => setRealtorCountry(event.target.value)}
                      className="w-full rounded-2xl border border-[#d8ddd8] bg-[#fcfaf6] px-4 py-3 text-sm text-[#101616] outline-none transition focus:border-[#0f5c50]"
                    >
                      {countryChoices.map((country) => (
                        <option key={country.code} value={country.code}>
                          {country.flag} {country.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#101616]" htmlFor="phoneNumber">
                      Business phone
                    </label>
                    <div className="grid grid-cols-[116px_1fr] gap-3">
                      <div className="rounded-2xl border border-[#d8ddd8] bg-[#fcfaf6] px-4 py-3 text-sm text-[#101616]">
                        {selectedCountry.flag} {selectedCountry.dialCode}
                      </div>
                      <input
                        id="phoneNumber"
                        type="tel"
                        value={phoneNumber}
                        onChange={(event) => setPhoneNumber(event.target.value)}
                        placeholder="801 234 5678"
                        className="w-full rounded-2xl border border-[#d8ddd8] bg-[#fcfaf6] px-4 py-3 text-sm text-[#101616] outline-none transition focus:border-[#0f5c50]"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-medium text-[#101616]" htmlFor="serviceMarket">
                    Service market
                  </label>
                  <select
                    id="serviceMarket"
                    value={serviceMarket}
                    onChange={(event) => setServiceMarket(event.target.value)}
                    className="w-full rounded-2xl border border-[#d8ddd8] bg-[#fcfaf6] px-4 py-3 text-sm text-[#101616] outline-none transition focus:border-[#0f5c50]"
                  >
                    <option value="Worldwide">Worldwide</option>
                    {countryChoices.map((country) => (
                      <option key={country.code} value={country.name}>
                        {country.flag} {country.name}
                      </option>
                    ))}
                  </select>
                  <p className="text-xs leading-6 text-[#66706e]">
                    Pick a country market or stay with <span className="font-semibold">Worldwide</span> if
                    your brokerage serves multiple regions.
                  </p>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#101616]" htmlFor="portfolioUrl">
                    Portfolio or website
                  </label>
                  <input
                    id="portfolioUrl"
                    type="url"
                    value={portfolioUrl}
                    onChange={(event) => setPortfolioUrl(event.target.value)}
                    placeholder="https://youragency.com"
                    className="w-full rounded-2xl border border-[#d8ddd8] bg-[#fcfaf6] px-4 py-3 text-sm text-[#101616] outline-none transition focus:border-[#0f5c50]"
                  />
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting || isGoogleLoading}
              className="w-full rounded-2xl bg-[#0f5c50] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0c4c42]"
            >
              {isSubmitting ? "Creating account..." : "Create account"}
            </button>
          </motion.div>
        </AnimatePresence>

        <p className="text-xs leading-6 text-[#66706e]">
          Temporary local signup is active for testing until backend auth is connected.
        </p>
      </form>
    </AuthShell>
  );
}
