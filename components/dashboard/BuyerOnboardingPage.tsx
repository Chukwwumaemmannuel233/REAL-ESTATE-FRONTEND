"use client";

import Link from "next/link";
import { ChangeEvent, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { toast } from "sonner";
import MotionReveal from "@/components/home/MotionReveal";
import { useLocalAuth } from "@/components/auth/useLocalAuth";
import { updateLocalSession } from "@/lib/auth/local-session";
import { onboardingDestinations } from "./user-data";

type VerificationForm = {
  idType: "National ID" | "International Passport" | "Driver License";
  documentNumber: string;
  primaryImageName: string;
  secondaryImageName: string;
  locationPermission: "local" | "expanded";
};

const stepItems = [
  "Confirm account details",
  "Verify identity and access level",
  "Activate location-based property feed",
  "Choose where to start inside the app",
] as const;

const verificationOptions = {
  "National ID": {
    title: "National ID",
    numberLabel: "ID number",
    placeholder: "Enter your national ID number",
    primaryLabel: "Front of ID card",
    secondaryLabel: "Back of ID card",
    helper:
      "Start with a simple card check. This helps us unlock local access without pushing into a heavy process too early.",
  },
  "International Passport": {
    title: "International Passport",
    numberLabel: "Passport number",
    placeholder: "Enter your passport number",
    primaryLabel: "Passport bio page",
    secondaryLabel: "Clear selfie photo",
    helper:
      "A passport route works well for international buyers. We only need the main bio page and a matching selfie for now.",
  },
  "Driver License": {
    title: "Driver License",
    numberLabel: "License number",
    placeholder: "Enter your driver license number",
    primaryLabel: "Front of license",
    secondaryLabel: "Selfie holding license",
    helper:
      "Driver license verification can start with the front of the card and a quick proof-of-holder image for trust.",
  },
} as const;

export default function BuyerOnboardingPage() {
  const { session } = useLocalAuth();
  const [currentStep, setCurrentStep] = useState(1);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [verification, setVerification] = useState<VerificationForm>({
    idType: "National ID",
    documentNumber: "",
    primaryImageName: "",
    secondaryImageName: "",
    locationPermission: "local",
  });
  const [feedActivated, setFeedActivated] = useState(false);
  const primaryInputRef = useRef<HTMLInputElement | null>(null);
  const secondaryInputRef = useRef<HTMLInputElement | null>(null);

  const userName = useMemo(() => {
    if (!session) {
      return "Your account";
    }

    return [session.firstName, session.lastName].filter(Boolean).join(" ");
  }, [session]);

  const selectedVerification = verificationOptions[verification.idType];

  const markStepComplete = (step: number, onComplete?: () => void) => {
    setCompletedSteps((previous) =>
      previous.includes(step) ? previous : [...previous, step]
    );

    onComplete?.();
    setCurrentStep((previous) => Math.min(previous + 1, stepItems.length));
  };

  const handleDocumentChange = (
    field: "primaryImageName" | "secondaryImageName",
    event: ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    setVerification((previous) => ({
      ...previous,
      [field]: file.name,
    }));
  };

  return (
    <main className="min-h-screen bg-[var(--background)] px-4 py-6 sm:px-6">
      <div className="mx-auto max-w-6xl space-y-6">
        <MotionReveal direction="left">
          <section className="border border-[#d8ddd8] bg-[#123b35] p-6 text-white sm:p-8">
            <p className="text-xs uppercase tracking-[0.28em] text-[#f2df98]">
              Buyer onboarding
            </p>
            <h1 className="font-headline mt-3 text-3xl font-bold tracking-[-0.06em] sm:text-4xl">
              Confirm identity, unlock access, then choose where to begin.
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/76">
              We will move through each step one after the other so the buyer
              account feels verified, guided, and ready before entry into the
              main dashboard.
            </p>
          </section>
        </MotionReveal>

        <div className="grid gap-5 xl:grid-cols-[0.92fr_1.08fr]">
          <MotionReveal
            direction="left"
            className="border border-[#d8ddd8] bg-[#fbf8f2]/80 p-6"
          >
            <p className="font-headline text-2xl font-bold tracking-[-0.05em] text-[#101616] sm:text-3xl">
              Onboarding sequence
            </p>
            <div className="mt-6 space-y-3">
              {stepItems.map((item, index) => {
                const step = index + 1;
                const completed = completedSteps.includes(step);
                const active = currentStep === step;

                return (
                  <motion.div
                    key={item}
                    layout
                    className={`flex items-center gap-4 border p-4 transition ${
                      active
                        ? "border-[#0f5c50] bg-white shadow-[0_18px_40px_rgba(15,92,80,0.08)]"
                        : "border-[#d8ddd8] bg-white/60"
                    }`}
                  >
                    <motion.div
                      initial={false}
                      animate={{
                        scale: completed ? [1, 1.08, 1] : 1,
                        backgroundColor: completed ? "#0f5c50" : active ? "#123b35" : "#ece7dc",
                        color: completed || active ? "#ffffff" : "#52605d",
                      }}
                      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                      className="flex h-11 w-11 items-center justify-center rounded-full text-sm font-semibold"
                    >
                      <AnimatePresence mode="wait" initial={false}>
                        {completed ? (
                          <motion.span
                            key={`done-${step}`}
                            initial={{ opacity: 0, scale: 0.72 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.72 }}
                            transition={{ duration: 0.28 }}
                            className="material-symbols-outlined text-[18px]"
                          >
                            done
                          </motion.span>
                        ) : (
                          <motion.span
                            key={`step-${step}`}
                            initial={{ opacity: 0, scale: 0.72 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.72 }}
                            transition={{ duration: 0.28 }}
                            className="text-sm font-semibold"
                          >
                            {step}
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </motion.div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#101616]">{item}</p>
                      <p className="mt-1 text-xs text-[#66706e]">
                        {completed
                          ? "Completed"
                          : active
                            ? "Current step"
                            : "Pending"}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </MotionReveal>

          <MotionReveal
            direction="right"
            className="border border-[#d8ddd8] bg-[#fbf8f2]/80 p-6"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 22 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-6"
              >
                {currentStep === 1 ? (
                  <>
                    <div>
                      <p className="text-xs uppercase tracking-[0.28em] text-[#8b7f63]">
                        Step 1
                      </p>
                      <h2 className="font-headline mt-3 text-2xl font-bold tracking-[-0.05em] text-[#101616] sm:text-3xl">
                        Confirm account details
                      </h2>
                      <p className="mt-3 text-sm leading-7 text-[#52605d]">
                        Check the core details from signup before identity
                        verification begins.
                      </p>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      {[
                        ["Account name", userName],
                        ["Email", session?.email || "No email found"],
                        ["Role", "Buyer / User"],
                        ["Initial access", "Local market only"],
                      ].map(([label, value]) => (
                        <div
                          key={label}
                          className="border border-[#d8ddd8] bg-white/70 p-4"
                        >
                          <p className="text-xs uppercase tracking-[0.22em] text-[#8b7f63]">
                            {label}
                          </p>
                          <p className="mt-2 text-sm font-semibold text-[#101616]">
                            {value}
                          </p>
                        </div>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        markStepComplete(1, () => {
                          toast.success("Account details confirmed.");
                        })
                      }
                      className="inline-flex rounded-full bg-[#0f5c50] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0c4c42]"
                    >
                      Continue to verification
                    </button>
                  </>
                ) : null}

                {currentStep === 2 ? (
                  <>
                    <div>
                      <p className="text-xs uppercase tracking-[0.28em] text-[#8b7f63]">
                        Step 2
                      </p>
                      <h2 className="font-headline mt-3 text-2xl font-bold tracking-[-0.05em] text-[#101616] sm:text-3xl">
                        Verify identity and access level
                      </h2>
                      <p className="mt-3 text-sm leading-7 text-[#52605d]">
                        Start with a lighter verification path. Choose the
                        document you are most comfortable using now, then we can
                        open local access first and expand later.
                      </p>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-3">
                      {(Object.keys(verificationOptions) as Array<keyof typeof verificationOptions>).map(
                        (option) => {
                          const active = verification.idType === option;

                          return (
                            <button
                              key={option}
                              type="button"
                              onClick={() =>
                                setVerification((previous) => ({
                                  ...previous,
                                  idType: option,
                                  documentNumber: "",
                                  primaryImageName: "",
                                  secondaryImageName: "",
                                }))
                              }
                              className={`border p-4 text-left transition ${
                                active
                                  ? "border-[#0f5c50] bg-white shadow-[0_18px_40px_rgba(15,92,80,0.08)]"
                                  : "border-[#d8ddd8] bg-white/60"
                              }`}
                            >
                              <p className="text-sm font-semibold text-[#101616]">
                                {option}
                              </p>
                              <p className="mt-2 text-xs leading-6 text-[#66706e]">
                                {verificationOptions[option].numberLabel}
                              </p>
                            </button>
                          );
                        }
                      )}
                    </div>

                    <div className="border border-[#d8ddd8] bg-white/70 p-5">
                      <p className="text-sm font-semibold text-[#101616]">
                        {selectedVerification.title}
                      </p>
                      <p className="mt-2 text-sm leading-7 text-[#52605d]">
                        {selectedVerification.helper}
                      </p>

                      <div className="mt-5 grid gap-4 sm:grid-cols-2">
                        <label className="space-y-2">
                          <span className="text-sm font-medium text-[#101616]">
                            {selectedVerification.numberLabel}
                          </span>
                          <input
                            type="text"
                            value={verification.documentNumber}
                            onChange={(event) =>
                              setVerification((previous) => ({
                                ...previous,
                                documentNumber: event.target.value,
                              }))
                            }
                            placeholder={selectedVerification.placeholder}
                            className="w-full rounded-2xl border border-[#d8ddd8] bg-[#fcfaf6] px-4 py-3 text-sm text-[#101616] outline-none transition focus:border-[#0f5c50]"
                          />
                        </label>

                        <div className="border border-dashed border-[#d8ddd8] bg-[#fcfaf6] p-4">
                          <p className="text-xs uppercase tracking-[0.2em] text-[#8b7f63]">
                            Verification flow
                          </p>
                          <p className="mt-2 text-sm leading-7 text-[#52605d]">
                            We start with local access first. Expanded market
                            access can be reviewed after this lighter trust step.
                          </p>
                        </div>
                      </div>

                      <div className="mt-5 grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                          <span className="text-sm font-medium text-[#101616]">
                            {selectedVerification.primaryLabel}
                          </span>
                          <button
                            type="button"
                            onClick={() => primaryInputRef.current?.click()}
                            className="flex min-h-28 w-full flex-col items-center justify-center border border-dashed border-[#cbd3ce] bg-[#fcfaf6] px-4 py-4 text-center transition hover:border-[#0f5c50]"
                          >
                            <span className="material-symbols-outlined text-[22px] text-[#0f5c50]">
                              add_a_photo
                            </span>
                            <span className="mt-2 text-sm font-medium text-[#101616]">
                              {verification.primaryImageName || "Upload image"}
                            </span>
                          </button>
                          <input
                            ref={primaryInputRef}
                            type="file"
                            accept="image/*"
                            onChange={(event) =>
                              handleDocumentChange("primaryImageName", event)
                            }
                            className="hidden"
                          />
                        </div>

                        <div className="space-y-2">
                          <span className="text-sm font-medium text-[#101616]">
                            {selectedVerification.secondaryLabel}
                          </span>
                          <button
                            type="button"
                            onClick={() => secondaryInputRef.current?.click()}
                            className="flex min-h-28 w-full flex-col items-center justify-center border border-dashed border-[#cbd3ce] bg-[#fcfaf6] px-4 py-4 text-center transition hover:border-[#0f5c50]"
                          >
                            <span className="material-symbols-outlined text-[22px] text-[#0f5c50]">
                              add_photo_alternate
                            </span>
                            <span className="mt-2 text-sm font-medium text-[#101616]">
                              {verification.secondaryImageName || "Upload image"}
                            </span>
                          </button>
                          <input
                            ref={secondaryInputRef}
                            type="file"
                            accept="image/*"
                            onChange={(event) =>
                              handleDocumentChange("secondaryImageName", event)
                            }
                            className="hidden"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid gap-3">
                      {[
                        {
                          label: "Local access",
                          value: "local" as const,
                          text: "Start with listings around your verified location.",
                        },
                        {
                          label: "Expanded access later",
                          value: "expanded" as const,
                          text: "Request broader market access after review.",
                        },
                      ].map((option) => (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() =>
                            setVerification((previous) => ({
                              ...previous,
                              locationPermission: option.value,
                            }))
                          }
                          className={`border p-4 text-left transition ${
                            verification.locationPermission === option.value
                              ? "border-[#0f5c50] bg-white shadow-[0_18px_40px_rgba(15,92,80,0.08)]"
                              : "border-[#d8ddd8] bg-white/60"
                          }`}
                        >
                          <p className="text-sm font-semibold text-[#101616]">
                            {option.label}
                          </p>
                          <p className="mt-1 text-sm leading-7 text-[#52605d]">
                            {option.text}
                          </p>
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        if (!verification.documentNumber.trim()) {
                          toast.error(`Enter your ${selectedVerification.numberLabel.toLowerCase()} to continue.`);
                          return;
                        }

                        if (!verification.primaryImageName || !verification.secondaryImageName) {
                          toast.error("Upload the requested images to continue.");
                          return;
                        }

                        markStepComplete(2, () => {
                          updateLocalSession((current) =>
                            current
                              ? {
                                  ...current,
                                  identityVerified: true,
                                  accessLevel: verification.locationPermission,
                                }
                              : current
                          );
                          toast.success("Identity verification recorded.");
                        });
                      }}
                      className="inline-flex rounded-full bg-[#0f5c50] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0c4c42]"
                    >
                      Save verification
                    </button>
                  </>
                ) : null}

                {currentStep === 3 ? (
                  <>
                    <div>
                      <p className="text-xs uppercase tracking-[0.28em] text-[#8b7f63]">
                        Step 3
                      </p>
                      <h2 className="font-headline mt-3 text-2xl font-bold tracking-[-0.05em] text-[#101616] sm:text-3xl">
                        Activate your location-based property feed
                      </h2>
                      <p className="mt-3 text-sm leading-7 text-[#52605d]">
                        This keeps the buyer experience focused around the
                        location tied to verification before broader discovery.
                      </p>
                    </div>

                    <div className="border border-[#d8ddd8] bg-white/70 p-5">
                      <p className="text-sm font-semibold text-[#101616]">
                        Feed status
                      </p>
                      <p className="mt-2 text-sm leading-7 text-[#52605d]">
                        Once activated, the dashboard starts with verified homes,
                        saved opportunities, and market intelligence matched to
                        your current access level.
                      </p>

                      <button
                        type="button"
                        onClick={() => setFeedActivated((previous) => !previous)}
                        className={`mt-5 inline-flex rounded-full px-4 py-2 text-sm font-semibold transition ${
                          feedActivated
                            ? "bg-[#123b35] text-white"
                            : "border border-[#d8ddd8] bg-[#f7f2ea] text-[#101616]"
                        }`}
                      >
                        {feedActivated ? "Feed activated" : "Activate feed"}
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        if (!feedActivated) {
                          toast.error("Activate the feed before moving on.");
                          return;
                        }

                        markStepComplete(3, () => {
                          toast.success("Buyer feed is now active.");
                        });
                      }}
                      className="inline-flex rounded-full bg-[#0f5c50] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0c4c42]"
                    >
                      Continue to start options
                    </button>
                  </>
                ) : null}

                {currentStep === 4 ? (
                  <>
                    <div>
                      <p className="text-xs uppercase tracking-[0.28em] text-[#8b7f63]">
                        Final step
                      </p>
                      <h2 className="font-headline mt-3 text-2xl font-bold tracking-[-0.05em] text-[#101616] sm:text-3xl">
                        Choose your starting screen
                      </h2>
                      <p className="mt-3 text-sm leading-7 text-[#52605d]">
                        Your account is ready. Pick the first screen you want to
                        enter and continue from there.
                      </p>
                    </div>

                    <div className="grid gap-4">
                      {onboardingDestinations.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => {
                            updateLocalSession((current) =>
                              current
                                ? {
                                    ...current,
                                    onboardingCompleted: true,
                                  }
                                : current
                            );
                            markStepComplete(4);
                          }}
                          className="border border-[#d8ddd8] bg-white/70 p-5 transition hover:-translate-y-0.5 hover:border-[#0f5c50]"
                        >
                          <p className="text-sm font-semibold text-[#101616]">
                            {item.title}
                          </p>
                          <p className="mt-2 text-sm leading-7 text-[#52605d]">
                            {item.description}
                          </p>
                        </Link>
                      ))}
                    </div>
                  </>
                ) : null}
              </motion.div>
            </AnimatePresence>
          </MotionReveal>
        </div>
      </div>
    </main>
  );
}
