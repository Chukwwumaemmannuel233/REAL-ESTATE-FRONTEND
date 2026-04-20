"use client";

import Image from "next/image";
import { ChangeEvent, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import MotionReveal from "@/components/home/MotionReveal";
import { useLocalAuth } from "@/components/auth/useLocalAuth";
import { updateLocalSession } from "@/lib/auth/local-session";

export default function UserProfilePage() {
  const { session } = useLocalAuth();
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const displayName = useMemo(() => {
    if (!session) {
      return "Client profile";
    }

    return [session.firstName, session.lastName].filter(Boolean).join(" ");
  }, [session]);

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    setIsUploading(true);

    try {
      const result = await readFileAsDataUrl(file);
      updateLocalSession((current) =>
        current
          ? {
              ...current,
              avatarUrl: result,
            }
          : current
      );
      toast.success("Profile image updated.");
    } catch {
      toast.error("We could not read that image. Try another one.");
    } finally {
      setIsUploading(false);
      event.target.value = "";
    }
  };

  return (
    <div className="space-y-6">
      <MotionReveal direction="left">
        <section className="border border-[#d8ddd8] bg-[#123b35] p-6 text-white sm:p-8">
          <p className="text-xs uppercase tracking-[0.28em] text-[#f2df98]">
            Profile
          </p>
          <h1 className="font-headline mt-3 text-3xl font-bold tracking-[-0.06em] sm:text-4xl">
            Identity, access, and account presentation live here.
          </h1>
        </section>
      </MotionReveal>

      <div className="grid gap-5 xl:grid-cols-[0.9fr_1.1fr]">
        <MotionReveal
          direction="left"
          className="border border-[#d8ddd8] bg-[#fbf8f2]/80 p-6"
        >
          <p className="font-headline text-2xl font-bold text-[#101616]">
            Profile image
          </p>

          <div className="mt-6 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
            <div className="relative h-28 w-28 overflow-hidden border border-[#d8ddd8] bg-white/70">
              {session?.avatarUrl ? (
                <Image
                  src={session.avatarUrl}
                  alt={`${displayName} profile`}
                  fill
                  sizes="112px"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center bg-[linear-gradient(180deg,rgba(15,92,80,0.15),rgba(18,59,53,0.9))] text-3xl font-semibold text-white">
                  {(session?.firstName || "C").slice(0, 1).toUpperCase()}
                </div>
              )}
            </div>

            <div className="space-y-3">
              <p className="text-sm leading-7 text-[#52605d]">
                Add a profile image here and we will reflect it across the buyer
                workspace header automatically.
              </p>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isUploading}
                  className="rounded-full bg-[#0f5c50] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#0c4c42]"
                >
                  {isUploading ? "Uploading..." : "Upload profile image"}
                </button>

                {session?.avatarUrl ? (
                  <button
                    type="button"
                    onClick={() => {
                      updateLocalSession((current) =>
                        current
                          ? {
                              ...current,
                              avatarUrl: undefined,
                            }
                          : current
                      );
                      toast.success("Profile image removed.");
                    }}
                    className="rounded-full border border-[#d8ddd8] px-4 py-3 text-sm font-medium text-[#101616] transition hover:bg-white/75"
                  >
                    Remove image
                  </button>
                ) : null}
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </div>
          </div>
        </MotionReveal>

        <MotionReveal
          direction="right"
          className="border border-[#d8ddd8] bg-[#fbf8f2]/80 p-6"
        >
          <p className="font-headline text-2xl font-bold text-[#101616]">
            Account status
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {[
              ["Name", displayName || "Pending"],
              ["Email", session?.email || "Pending"],
              [
                "Identity verification",
                session?.identityVerified ? "Verified" : "Pending",
              ],
              [
                "Access level",
                session?.accessLevel === "expanded" ? "Expanded" : "Local only",
              ],
              [
                "Onboarding",
                session?.onboardingCompleted ? "Completed" : "In progress",
              ],
              ["Role", session?.role === "realtor" ? "Realtor" : "Buyer"],
            ].map(([label, value]) => (
              <div
                key={label}
                className="border border-[#d8ddd8] bg-white/60 p-4"
              >
                <p className="text-xs uppercase tracking-[0.22em] text-[#8b7f63]">
                  {label}
                </p>
                <p className="mt-2 text-sm font-semibold text-[#101616]">{value}</p>
              </div>
            ))}
          </div>
        </MotionReveal>
      </div>
    </div>
  );
}

function readFileAsDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result);
        return;
      }

      reject(new Error("Invalid image result"));
    };
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}
