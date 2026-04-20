import MotionReveal from "@/components/home/MotionReveal";

type RealtorMessagesPageProps = {
  client?: string;
  property?: string;
};

export default function RealtorMessagesPage({
  client,
  property,
}: RealtorMessagesPageProps) {
  const threadLabel = client || "Active client";

  return (
    <div className="space-y-6">
      <MotionReveal direction="left">
        <section className="border border-[#d8ddd8] bg-[#fbf8f2]/82 p-6">
          <p className="text-xs uppercase tracking-[0.28em] text-[#8b7f63]">
            Realtor messages
          </p>
          <h1 className="font-headline mt-3 text-3xl font-bold tracking-[-0.06em] text-[#101616] sm:text-4xl">
            Message threads and follow-up stay visible here.
          </h1>
        </section>
      </MotionReveal>

      <div className="grid gap-5 xl:grid-cols-[0.88fr_1.12fr]">
        <MotionReveal direction="left" className="border border-[#d8ddd8] bg-[#fbf8f2]/82 p-6">
          <p className="text-sm font-semibold text-[#101616]">{threadLabel}</p>
          <p className="mt-2 text-sm leading-7 text-[#52605d]">
            {property
              ? `This thread is linked to ${property}.`
              : "Open a conversation from clients, inquiries, or listing management."}
          </p>
          <div className="mt-5 grid gap-3">
            {["New buyer interest", "Requested room photos", "Call follow-up due"].map((item) => (
              <div
                key={item}
                className="border border-[#d8ddd8] bg-white/75 p-4 text-sm text-[#52605d]"
              >
                {item}
              </div>
            ))}
          </div>
        </MotionReveal>

        <MotionReveal direction="right" className="border border-[#d8ddd8] bg-[#fbf8f2]/82 p-6">
          <div className="space-y-3">
            {[
              "Hello, I can share the next viewing windows and room gallery update.",
              "Please send the latest bedroom and parlour images.",
              "I have attached the shortlist and will confirm the next call time.",
            ].map((item, index) => (
              <div
                key={item}
                className={`max-w-[38rem] border px-4 py-4 text-sm leading-7 ${
                  index % 2 === 0
                    ? "border-[#d8ddd8] bg-white/78 text-[#52605d]"
                    : "ml-auto border-[#7b5c24] bg-[#f6efe2] text-[#5f4518]"
                }`}
              >
                {item}
              </div>
            ))}
          </div>
        </MotionReveal>
      </div>
    </div>
  );
}
