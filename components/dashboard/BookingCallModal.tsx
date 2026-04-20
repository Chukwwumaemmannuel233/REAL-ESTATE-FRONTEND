"use client";

import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";

type BookingCallModalProps = {
  open: boolean;
  onClose: () => void;
  agentName: string;
  propertyName: string;
};

export default function BookingCallModal({
  open,
  onClose,
  agentName,
  propertyName,
}: BookingCallModalProps) {
  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-[#101616]/45"
          />
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 14 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="fixed left-1/2 top-1/2 z-50 w-[min(92vw,36rem)] -translate-x-1/2 -translate-y-1/2 border border-[#d8ddd8] bg-[#fbf8f2] p-6 shadow-[0_24px_70px_rgba(16,22,22,0.2)]"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-[#8b7f63]">
                  Book a call
                </p>
                <h3 className="font-headline mt-3 text-2xl font-bold tracking-[-0.04em] text-[#101616]">
                  Schedule with {agentName}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#52605d]">
                  We are attaching this request to <span className="font-semibold">{propertyName}</span> so
                  the agent sees the exact property context.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="border border-[#d8ddd8] bg-white/70 px-3 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#101616]"
              >
                Close
              </button>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <label className="space-y-2">
                <span className="text-sm font-medium text-[#101616]">Preferred day</span>
                <input
                  type="text"
                  placeholder="Friday"
                  className="w-full border border-[#d8ddd8] bg-white/72 px-4 py-3 text-sm text-[#101616] outline-none transition focus:border-[#0f5c50]"
                />
              </label>
              <label className="space-y-2">
                <span className="text-sm font-medium text-[#101616]">Preferred time</span>
                <input
                  type="text"
                  placeholder="3:00 PM"
                  className="w-full border border-[#d8ddd8] bg-white/72 px-4 py-3 text-sm text-[#101616] outline-none transition focus:border-[#0f5c50]"
                />
              </label>
            </div>

            <label className="mt-4 block space-y-2">
              <span className="text-sm font-medium text-[#101616]">Call note</span>
              <textarea
                placeholder="What would you like to discuss in the call?"
                className="min-h-32 w-full border border-[#d8ddd8] bg-white/72 px-4 py-3 text-sm leading-7 text-[#101616] outline-none transition focus:border-[#0f5c50]"
              />
            </label>

            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  toast.success(`Call request sent to ${agentName}.`);
                  onClose();
                }}
                className="bg-[#0f5c50] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#0c4c42]"
              >
                Confirm call request
              </button>
              <button
                type="button"
                onClick={onClose}
                className="border border-[#d8ddd8] bg-white/72 px-4 py-3 text-sm font-medium text-[#101616] transition hover:bg-white"
              >
                Cancel
              </button>
            </div>
          </motion.div>
        </>
      ) : null}
    </AnimatePresence>
  );
}
