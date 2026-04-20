"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import BookingCallModal from "./BookingCallModal";

type AgentAssistPanelProps = {
  agentSlug?: string;
  agentName: string;
  propertyName: string;
};

const quickPrompts = [
  "I want to schedule a viewing this week.",
  "Can you share the full room gallery and floor details?",
  "I would like to know the negotiation range for this property.",
  "Please send me the best next steps to move forward.",
];

const smartReplies = [
  "Ask for a video walkthrough",
  "Request a private call",
  "Ask about neighborhood fit",
  "Confirm current availability",
];

const commonFixes: Array<[RegExp, string]> = [
  [/\bpls\b/gi, "please"],
  [/\bpls\b/gi, "please"],
  [/\bi\b/g, "I"],
  [/\bu\b/gi, "you"],
  [/\bim\b/gi, "I'm"],
  [/\bcant\b/gi, "can't"],
  [/\bwanna\b/gi, "want to"],
  [/\bthx\b/gi, "thanks"],
];

export default function AgentAssistPanel({
  agentSlug,
  agentName,
  propertyName,
}: AgentAssistPanelProps) {
  const [draft, setDraft] = useState("");
  const [bookingOpen, setBookingOpen] = useState(false);

  const reviewedDraft = useMemo(() => {
    if (!draft.trim()) {
      return "";
    }

    let nextDraft = draft.trim();

    commonFixes.forEach(([pattern, replacement]) => {
      nextDraft = nextDraft.replace(pattern, replacement);
    });

    nextDraft = nextDraft.replace(/\s{2,}/g, " ");
    nextDraft =
      nextDraft.charAt(0).toUpperCase() + nextDraft.slice(1);

    if (!/[.!?]$/.test(nextDraft)) {
      nextDraft = `${nextDraft}.`;
    }

    return nextDraft === draft.trim() ? "" : nextDraft;
  }, [draft]);

  return (
    <section className="border border-[#d8ddd8] bg-[#fbf8f2]/82 p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-[#8b7f63]">
            AI assist
          </p>
          <h3 className="font-headline mt-2 text-2xl font-bold tracking-[-0.04em] text-[#101616]">
            Reach out to {agentName}
          </h3>
        </div>
        <span className="border border-[#d8ddd8] bg-white/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0f5c50]">
          Help enabled
        </span>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {smartReplies.map((reply) => (
          <button
            key={reply}
            type="button"
            onClick={() => setDraft(reply)}
            className="border border-[#d8ddd8] bg-white/68 px-3 py-2 text-xs font-medium text-[#52605d] transition hover:border-[#0f5c50] hover:text-[#101616]"
          >
            {reply}
          </button>
        ))}
      </div>

      <div className="mt-5 space-y-2">
        <label className="text-sm font-medium text-[#101616]" htmlFor="agent-draft">
          Message draft
        </label>
        <textarea
          id="agent-draft"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          spellCheck
          placeholder={`Write your message about ${propertyName}`}
          className="min-h-36 w-full border border-[#d8ddd8] bg-white/74 px-4 py-3 text-sm leading-7 text-[#101616] outline-none transition focus:border-[#0f5c50]"
        />
      </div>

      {reviewedDraft ? (
        <div className="mt-4 border border-dashed border-[#0f5c50] bg-[#edf6f3] p-4">
          <p className="text-xs uppercase tracking-[0.2em] text-[#0f5c50]">
            Writing review
          </p>
          <p className="mt-2 text-sm leading-7 text-[#123b35]">
            {reviewedDraft}
          </p>
          <button
            type="button"
            onClick={() => setDraft(reviewedDraft)}
            className="mt-3 border border-[#0f5c50] bg-white px-3 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#0f5c50]"
          >
            Apply correction
          </button>
        </div>
      ) : null}

      <div className="mt-5 flex flex-wrap gap-2">
        {quickPrompts.map((prompt) => (
          <button
            key={prompt}
            type="button"
            onClick={() => setDraft(prompt)}
            className="border border-[#d8ddd8] bg-white/68 px-3 py-2 text-xs font-medium text-[#52605d] transition hover:border-[#0f5c50] hover:text-[#101616]"
          >
            {prompt}
          </button>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => {
            if (!draft.trim()) {
              toast.error("Write a message first so the agent has context.");
              return;
            }
            window.localStorage.setItem("meridian_agent_draft", draft);
            toast.success(`Message draft prepared for ${agentName}.`);
          }}
          className="bg-[#0f5c50] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#0c4c42]"
        >
          Send message
        </button>
        <button
          type="button"
          onClick={() => setBookingOpen(true)}
          className="border border-[#d8ddd8] bg-white/70 px-4 py-3 text-sm font-medium text-[#101616] transition hover:bg-white"
        >
          Book call
        </button>
        <Link
          href={
            agentSlug
              ? `/user/messages?agent=${agentSlug}&property=${encodeURIComponent(propertyName)}`
              : "/user/messages"
          }
          className="border border-[#d8ddd8] bg-white/70 px-4 py-3 text-sm font-medium text-[#101616] transition hover:bg-white"
        >
          Open chat
        </Link>
      </div>

      <BookingCallModal
        open={bookingOpen}
        onClose={() => setBookingOpen(false)}
        agentName={agentName}
        propertyName={propertyName}
      />
    </section>
  );
}
