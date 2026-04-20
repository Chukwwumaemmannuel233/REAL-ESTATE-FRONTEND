"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import MotionReveal from "@/components/home/MotionReveal";
import AgentAssistPanel from "./AgentAssistPanel";
import { getPropertyBySlug } from "@/components/listings/listings-data";

const inquiries = [
  {
    propertySlug: "azure-crest-villa",
    status: "Awaiting response",
    time: "2 hours ago",
    note: "Asked for the full room gallery and the fastest time for a waterfront viewing.",
  },
  {
    propertySlug: "skyline-reserve",
    status: "Realtor replied",
    time: "Yesterday",
    note: "Agent confirmed availability and asked whether you prefer a call or live video walkthrough.",
  },
  {
    propertySlug: "glassline-manor",
    status: "Call requested",
    time: "2 days ago",
    note: "You requested a direct call after reviewing pricing and family-living suitability.",
  },
] as const;

const toneMap: Record<string, string> = {
  "Awaiting response": "bg-[#f3ede0] text-[#8b6b22]",
  "Realtor replied": "bg-[#edf6f3] text-[#0f5c50]",
  "Call requested": "bg-[#eaf0fb] text-[#2f5f9b]",
};

export default function UserInquiriesPage() {
  const resolvedInquiries = useMemo(
    () =>
      inquiries
        .map((inquiry) => {
          const property = getPropertyBySlug(inquiry.propertySlug);

          if (!property) {
            return null;
          }

          return { inquiry, property };
        })
        .filter(
          (
            item
          ): item is {
            inquiry: (typeof inquiries)[number];
            property: NonNullable<ReturnType<typeof getPropertyBySlug>>;
          } => item !== null
        ),
    []
  );

  const [selectedSlug, setSelectedSlug] = useState(
    resolvedInquiries[0]?.property.slug ?? ""
  );

  const activeInquiry =
    resolvedInquiries.find((item) => item.property.slug === selectedSlug) ??
    resolvedInquiries[0];

  return (
    <div className="space-y-6">
      <MotionReveal direction="left">
        <section className="border border-[#d8ddd8] bg-[#fbf8f2]/80 p-6">
          <p className="text-xs uppercase tracking-[0.28em] text-[#8b7f63]">
            Inquiry center
          </p>
          <h1 className="font-headline mt-3 text-4xl font-bold tracking-[-0.06em] text-[#101616]">
            Every conversation should be visible in one place.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-[#52605d]">
            Review property ownership, see who the assigned agent is, and choose
            whether you want to chat, message, or request a call.
          </p>
        </section>
      </MotionReveal>

      <div className="grid gap-5 xl:grid-cols-[0.98fr_1.02fr]">
        <div className="space-y-4">
          {resolvedInquiries.map(({ inquiry, property }, index) => (
            <MotionReveal
              key={property.slug}
              direction={index % 2 === 0 ? "left" : "right"}
              className={`overflow-hidden border ${
                selectedSlug === property.slug
                  ? "border-[#0f5c50] bg-white shadow-[0_18px_40px_rgba(15,92,80,0.08)]"
                  : "border-[#d8ddd8] bg-[#fbf8f2]/80"
              }`}
            >
              <div
                role="button"
                tabIndex={0}
                onClick={() => setSelectedSlug(property.slug)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setSelectedSlug(property.slug);
                  }
                }}
                className="w-full cursor-pointer text-left"
              >
                <div className="flex flex-col sm:flex-row">
                  <div className="relative h-52 w-full sm:h-auto sm:w-52">
                    <Image
                      src={property.image}
                      alt={property.name}
                      fill
                      sizes="(max-width: 640px) 100vw, 208px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 p-5">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <p className="clamp-2 text-sm font-semibold text-[#101616]">
                          {property.name}
                        </p>
                        <p className="clamp-1 mt-1 text-sm text-[#52605d]">
                          {property.neighborhood}, {property.city}
                        </p>
                        <p className="mt-2 text-xs uppercase tracking-[0.24em] text-[#8b7f63]">
                          Ref {property.reference}
                        </p>
                        <p className="mt-3 text-sm text-[#52605d]">{inquiry.time}</p>
                      </div>
                      <span
                        className={`px-4 py-2 text-sm font-medium ${toneMap[inquiry.status]}`}
                      >
                        {inquiry.status}
                      </span>
                    </div>

                    <Link
                      href={`/agents/${property.agent.slug}`}
                      className="mt-4 flex items-center gap-3 border border-[#d8ddd8] bg-white/60 px-3 py-3 transition hover:border-[#0f5c50]"
                    >
                      <div className="relative h-11 w-11 overflow-hidden rounded-full">
                        <Image
                          src={property.agent.image}
                          alt={property.agent.name}
                          fill
                          sizes="44px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="clamp-1 text-sm font-semibold text-[#101616]">
                          {property.agent.name}
                        </p>
                        <p className="clamp-1 text-xs text-[#52605d]">
                          {property.agent.title}
                        </p>
                      </div>
                    </Link>

                    <p className="clamp-3 mt-4 text-sm leading-7 text-[#52605d]">
                      {inquiry.note}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-3">
                      <Link
                        href={`/user/listings/${property.slug}`}
                        className="bg-[#0f5c50] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#0c4c42]"
                      >
                        View property
                      </Link>
                      <Link
                        href={`/user/messages?agent=${property.agent.slug}&property=${encodeURIComponent(property.name)}`}
                        className="border border-[#d8ddd8] bg-white/70 px-4 py-3 text-sm text-[#52605d] transition hover:bg-white"
                      >
                        Reach out now
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </MotionReveal>
          ))}
        </div>

        {activeInquiry ? (
          <div className="space-y-5">
            <MotionReveal
              direction="right"
              className="border border-[#d8ddd8] bg-[#fbf8f2]/82 p-6"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.28em] text-[#8b7f63]">
                    Active conversation
                  </p>
                  <h2 className="font-headline mt-3 text-2xl font-bold tracking-[-0.05em] text-[#101616]">
                    {activeInquiry.property.name}
                  </h2>
                  <p className="mt-2 text-sm leading-7 text-[#52605d]">
                    {activeInquiry.property.agent.name} owns this conversation on behalf of{" "}
                    {activeInquiry.property.agent.agency}.
                  </p>
                </div>
                <span
                  className={`px-4 py-2 text-sm font-medium ${toneMap[activeInquiry.inquiry.status]}`}
                >
                  {activeInquiry.inquiry.status}
                </span>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-[0.92fr_1.08fr]">
                <div className="relative min-h-64 overflow-hidden border border-[#d8ddd8]">
                  <Image
                    src={activeInquiry.property.image}
                    alt={activeInquiry.property.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 320px"
                    className="object-cover"
                  />
                </div>
                <div className="space-y-4">
                  <div className="border border-[#d8ddd8] bg-white/60 p-4">
                    <p className="text-sm font-semibold text-[#101616]">
                      Reach the owner agent
                    </p>
                    <p className="mt-2 text-sm leading-7 text-[#52605d]">
                      Choose the best next action: send a message, ask for a
                      call, or start a lighter chat thread first.
                    </p>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {[
                      "Request a private call",
                      "Open a chat thread",
                      "Ask for more room photos",
                      "Request pricing clarity",
                    ].map((item) => (
                      <Link
                        key={item}
                        href={
                          item === "Open a chat thread"
                            ? `/user/messages?agent=${activeInquiry.property.agent.slug}&property=${encodeURIComponent(activeInquiry.property.name)}`
                            : item === "Request a private call"
                              ? "/book-call"
                              : `/user/listings/${activeInquiry.property.slug}`
                        }
                        className="border border-[#d8ddd8] bg-white/60 p-4 text-sm leading-7 text-[#52605d] transition hover:bg-white"
                      >
                        {item}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </MotionReveal>

            <MotionReveal direction="right">
              <AgentAssistPanel
                agentSlug={activeInquiry.property.agent.slug}
                agentName={activeInquiry.property.agent.name}
                propertyName={activeInquiry.property.name}
              />
            </MotionReveal>
          </div>
        ) : null}
      </div>
    </div>
  );
}
