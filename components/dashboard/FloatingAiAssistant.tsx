"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type ChatMessage = {
  role: "assistant" | "user";
  text: string;
};

const starterQuestions = [
  "How do I book a viewing?",
  "How do I reach an agent?",
  "What does verification mean here?",
  "How do inquiries and messages work?",
];

function buildReply(question: string) {
  const normalized = question.toLowerCase();

  if (normalized.includes("viewing") || normalized.includes("book")) {
    return "To book a viewing, open the property, use the call or chat options, and send your preferred day or time. Later, the backend will connect this to real scheduling.";
  }

  if (normalized.includes("agent") || normalized.includes("realtor")) {
    return "You can reach an agent from the property page, inquiry center, or the public agent dashboard. Each property now shows its assigned agent and agency.";
  }

  if (normalized.includes("verification")) {
    return "Verification helps control trusted access. Buyers begin with lighter verification, then broader actions and search access can expand later.";
  }

  if (normalized.includes("message") || normalized.includes("inquir")) {
    return "Inquiries work like tracked interest around a property, while messages are the direct chat history between you and the agent. We can later add delivery state and encryption.";
  }

  return "I can help with listings, verification, agent contact, inquiries, and platform guidance. Ask me anything about how this real estate experience works.";
}

export default function FloatingAiAssistant() {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      text: "Hello. I am your AI concierge. Ask me about listings, agents, verification, inquiries, or how this platform works.",
    },
  ]);

  const canSend = draft.trim().length > 0;

  const suggestedReplies = useMemo(
    () => starterQuestions.filter((question) => !messages.some((item) => item.text === question)),
    [messages]
  );

  const sendMessage = (text: string) => {
    const cleanText = text.trim();

    if (!cleanText) {
      return;
    }

    setMessages((previous) => [
      ...previous,
      { role: "user", text: cleanText },
      { role: "assistant", text: buildReply(cleanText) },
    ]);
    setDraft("");
  };

  return (
    <>
      <motion.button
        type="button"
        aria-label="Open AI concierge"
        onClick={() => setOpen(true)}
        initial={{ opacity: 0, scale: 0.88, y: 16 }}
        animate={{
          opacity: 1,
          scale: 1,
          y: [0, -4, 0],
          rotate: [0, -1.2, 1.2, 0],
        }}
        transition={{
          opacity: { duration: 0.35, ease: [0.16, 1, 0.3, 1], delay: 0.12 },
          scale: { duration: 0.35, ease: [0.16, 1, 0.3, 1], delay: 0.12 },
          y: { duration: 3.8, repeat: Infinity, ease: "easeInOut" },
          rotate: { duration: 3.8, repeat: Infinity, ease: "easeInOut" },
        }}
        className="fixed bottom-5 right-5 z-30"
      >
        <div className="relative h-14 w-14 overflow-hidden border border-[#d8ddd8] bg-[#fbf8f2] shadow-[0_18px_30px_rgba(16,22,22,0.16)] sm:h-16 sm:w-16">
          <Image
            src="/ai-concierge.svg"
            alt="AI concierge"
            fill
            sizes="64px"
            className="object-cover"
          />
        </div>
      </motion.button>

      <AnimatePresence>
        {open ? (
          <>
            <motion.button
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 bg-[#101616]/45"
            />
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="fixed left-1/2 top-1/2 z-50 flex h-[min(78vh,42rem)] w-[min(94vw,28rem)] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden border border-[#d8ddd8] bg-[#fbf8f2]/98 shadow-[0_24px_70px_rgba(16,22,22,0.2)] backdrop-blur-md"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#d8ddd8] px-4 py-4 sm:px-5">
                <div className="flex items-start gap-3">
                  <div className="relative h-12 w-12 overflow-hidden border border-[#d8ddd8] bg-white">
                    <Image
                      src="/ai-concierge.svg"
                      alt="AI concierge"
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-[0.22em] text-[#8b7f63]">
                      AI concierge
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#101616]">
                      Ask me anything about this platform
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="border border-[#d8ddd8] bg-white/80 px-3 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#101616]"
                >
                  Close
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-4 py-4 sm:px-5">
                <div className="space-y-3">
                  {messages.map((message, index) => (
                    <div
                      key={`${message.role}-${index}`}
                      className={`max-w-[85%] border px-4 py-3 text-sm leading-7 ${
                        message.role === "assistant"
                          ? "border-[#d8ddd8] bg-white/78 text-[#52605d]"
                          : "ml-auto border-[#0f5c50] bg-[#edf6f3] text-[#123b35]"
                      }`}
                    >
                      {message.text}
                    </div>
                  ))}
                </div>

                {suggestedReplies.length > 0 ? (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {suggestedReplies.map((question) => (
                      <button
                        key={question}
                        type="button"
                        onClick={() => sendMessage(question)}
                        className="border border-[#d8ddd8] bg-white/72 px-3 py-2 text-xs font-medium text-[#52605d] transition hover:border-[#0f5c50] hover:text-[#101616]"
                      >
                        {question}
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>

              <div className="border-t border-[#d8ddd8] px-4 py-4 sm:px-5">
                <div className="space-y-3">
                  <textarea
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                    placeholder="Type your question here"
                    className="min-h-24 w-full border border-[#d8ddd8] bg-white/76 px-4 py-3 text-sm leading-7 text-[#101616] outline-none transition focus:border-[#0f5c50]"
                  />

                  <button
                    type="button"
                    onClick={() => sendMessage(draft)}
                    disabled={!canSend}
                    className="w-full bg-[#0f5c50] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#0c4c42] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Send question
                  </button>

                  <Link
                    href="/agents"
                    onClick={() => setOpen(false)}
                    className="block border border-[#d8ddd8] bg-white/80 px-4 py-3 text-center text-sm font-medium text-[#101616] transition hover:bg-white"
                  >
                    Find realtors
                  </Link>

                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#8b7f63]">
                    Powered by Codex
                  </p>
                </div>
              </div>
            </motion.div>
          </>
        ) : null}
      </AnimatePresence>
    </>
  );
}
