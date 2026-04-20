"use client";

import Link from "next/link";
import MotionReveal from "@/components/home/MotionReveal";
import { useLocalAuth } from "@/components/auth/useLocalAuth";

export default function RealtorProfilePage() {
  const { session } = useLocalAuth();

  return (
    <div className="space-y-6">
      <MotionReveal direction="left">
        <section className="border border-[#d8ddd8] bg-[#7b5c24] p-6 text-white sm:p-8">
          <p className="text-xs uppercase tracking-[0.28em] text-[#f2df98]">
            Realtor profile
          </p>
          <h1 className="font-headline mt-3 text-3xl font-bold tracking-[-0.06em] sm:text-4xl">
            Business identity and market reach belong here.
          </h1>
        </section>
      </MotionReveal>

      <div className="grid gap-5 xl:grid-cols-[0.92fr_1.08fr]">
        <MotionReveal
          direction="left"
          className="border border-[#d8ddd8] bg-[#fbf8f2]/82 p-6"
        >
          <p className="font-headline text-2xl font-bold text-[#101616]">
            Account details
          </p>
          <div className="mt-5 grid gap-3">
            {[
              ["Name", [session?.firstName, session?.lastName].filter(Boolean).join(" ") || "Pending"],
              ["Email", session?.email || "Pending"],
              ["Role", "Realtor"],
              ["Workspace", "Business dashboard active"],
            ].map(([label, value]) => (
              <div
                key={label}
                className="border border-[#d8ddd8] bg-white/62 p-4"
              >
                <p className="text-xs uppercase tracking-[0.22em] text-[#8b7f63]">
                  {label}
                </p>
                <p className="clamp-2 mt-2 text-sm font-semibold text-[#101616]">{value}</p>
              </div>
            ))}
          </div>
        </MotionReveal>

        <MotionReveal
          direction="right"
          className="border border-[#d8ddd8] bg-[#fbf8f2]/82 p-6"
        >
          <p className="font-headline text-2xl font-bold text-[#101616]">
            Planned business fields
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {[
              "Agency identity",
              "License details",
              "Service market",
              "Call availability",
              "Lead routing rules",
              "Public agent profile",
            ].map((item) => (
              <div
                key={item}
                className="border border-[#d8ddd8] bg-white/62 p-4 text-sm text-[#52605d]"
              >
                {item}
              </div>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/realtor/profile?panel=brand"
              className="bg-[#7b5c24] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#664a1d]"
            >
              Update brand details
            </Link>
            <Link
              href="/agents"
              className="border border-[#d8ddd8] bg-white/72 px-4 py-3 text-sm font-medium text-[#101616] transition hover:bg-white"
            >
              Preview public profile
            </Link>
          </div>
        </MotionReveal>
      </div>
    </div>
  );
}
