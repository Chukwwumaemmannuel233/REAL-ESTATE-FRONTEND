"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { toast } from "sonner";
import MotionReveal from "@/components/home/MotionReveal";
import { agents, getAgentBySlug } from "@/components/listings/listings-data";

const initialMessages = [
  { from: "agent", text: "Hello, I saw your interest in this property. How can I help?", time: "09:20" },
  { from: "user", text: "I would like to know the best next step and viewing options.", time: "09:28" },
  { from: "agent", text: "I can share more room photos, arrange a call, or hold a private viewing slot.", time: "09:31" },
] as const;

const replySuggestions = [
  "Can you send more room images?",
  "I want to book a viewing this week.",
  "Is the asking price still current?",
  "Can we move this to a private call?",
];

type MessageItem = {
  from: "agent" | "user";
  text: string;
  time: string;
};

export default function UserMessagesPage() {
  const searchParams = useSearchParams();
  const agentSlug = searchParams.get("agent") || agents[0]?.slug || "";
  const propertyName = searchParams.get("property") || "this property";
  const agent = getAgentBySlug(agentSlug) ?? agents[0];
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<MessageItem[]>([...initialMessages]);

  const threadTitle = useMemo(
    () => `${agent?.name || "Agent"} on ${propertyName}`,
    [agent?.name, propertyName]
  );

  if (!agent) {
    return null;
  }

  return (
    <div className="space-y-6">
      <MotionReveal direction="left">
        <section className="border border-[#d8ddd8] bg-[#123b35] p-6 text-white sm:p-8">
          <p className="text-xs uppercase tracking-[0.28em] text-[#f2df98]">
            Messages
          </p>
          <h1 className="font-headline mt-3 text-3xl font-bold tracking-[-0.06em] sm:text-4xl">
            Follow the full chat history
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/76">
            Message history can stay visible here now, and later we can layer in
            encryption and delivery states from the backend.
          </p>
        </section>
      </MotionReveal>

      <div className="grid gap-5 xl:grid-cols-[0.84fr_1.16fr]">
        <MotionReveal
          direction="left"
          className="border border-[#d8ddd8] bg-[#fbf8f2]/82 p-6"
        >
          <div className="flex items-center gap-4 border border-[#d8ddd8] bg-white/65 p-4">
            <div className="relative h-16 w-16 overflow-hidden rounded-full">
              <Image
                src={agent.image}
                alt={agent.name}
                fill
                sizes="64px"
                className="object-cover"
              />
            </div>
            <div>
                  <Link
                    href={`/agents/${agent.slug}`}
                    className="clamp-1 text-sm font-semibold text-[#101616] hover:underline"
                  >
                    {agent.name}
                  </Link>
                  <p className="clamp-1 mt-1 text-sm text-[#52605d]">{agent.title}</p>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#8b7f63]">
                    {agent.agency}
                  </p>
            </div>
          </div>

          <div className="mt-5 border border-[#d8ddd8] bg-white/60 p-4">
            <p className="text-xs uppercase tracking-[0.22em] text-[#8b7f63]">
              Active thread
            </p>
            <p className="clamp-2 mt-2 text-sm font-semibold text-[#101616]">{threadTitle}</p>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {replySuggestions.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setDraft(item)}
                className="border border-[#d8ddd8] bg-white/68 px-3 py-2 text-xs font-medium text-[#52605d] transition hover:border-[#0f5c50] hover:text-[#101616]"
              >
                {item}
              </button>
            ))}
          </div>
        </MotionReveal>

        <MotionReveal
          direction="right"
          className="border border-[#d8ddd8] bg-[#fbf8f2]/82 p-6"
        >
          <div className="space-y-4">
            {messages.map((message, index) => (
              <div
                key={`${message.time}-${index}`}
                className={`max-w-[38rem] border px-4 py-4 text-sm leading-7 ${
                  message.from === "user"
                    ? "ml-auto border-[#0f5c50] bg-[#edf6f3] text-[#123b35]"
                    : "border-[#d8ddd8] bg-white/70 text-[#52605d]"
                }`}
              >
                <p>{message.text}</p>
                <p className="mt-3 text-xs uppercase tracking-[0.18em] opacity-60">
                  {message.time}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 border border-[#d8ddd8] bg-white/68 p-4">
            <label className="text-sm font-medium text-[#101616]" htmlFor="message-draft">
              Reply
            </label>
            <textarea
              id="message-draft"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Write your reply here"
              className="mt-3 min-h-32 w-full border border-[#d8ddd8] bg-white px-4 py-3 text-sm leading-7 text-[#101616] outline-none transition focus:border-[#0f5c50]"
            />
            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  if (!draft.trim()) {
                    toast.error("Write a reply before sending.");
                    return;
                  }
                  setMessages((current) => [
                    ...current,
                    { from: "user", text: draft.trim(), time: "Now" },
                  ]);
                  setDraft("");
                  toast.success("Reply added to the local thread.");
                }}
                className="bg-[#0f5c50] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#0c4c42]"
              >
                Send reply
              </button>
              <button
                type="button"
                onClick={() => {
                  window.localStorage.setItem("meridian_message_draft", draft);
                  toast.success("Draft saved locally.");
                }}
                className="border border-[#d8ddd8] bg-white px-4 py-3 text-sm font-medium text-[#101616] transition hover:bg-[#fbf8f2]"
              >
                Save draft
              </button>
            </div>
          </div>
        </MotionReveal>
      </div>
    </div>
  );
}
