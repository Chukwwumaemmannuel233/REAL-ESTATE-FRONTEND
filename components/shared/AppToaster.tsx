"use client";

import { Toaster } from "sonner";

export default function AppToaster() {
  return (
    <Toaster
      position="top-right"
      richColors
      visibleToasts={4}
      toastOptions={{
        classNames: {
          toast: "!border !border-[#d8ddd8] !bg-[#fbf8f2] !text-[#101616]",
          title: "!text-[#101616]",
          description: "!text-[#52605d]",
          actionButton: "!bg-[#0f5c50] !text-white",
          cancelButton: "!bg-white !text-[#101616]",
        },
      }}
    />
  );
}
