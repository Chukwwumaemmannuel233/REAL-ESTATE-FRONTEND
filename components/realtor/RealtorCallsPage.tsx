import MotionReveal from "@/components/home/MotionReveal";

type RealtorCallsPageProps = {
  client?: string;
  property?: string;
};

export default function RealtorCallsPage({
  client,
  property,
}: RealtorCallsPageProps) {
  return (
    <div className="space-y-6">
      <MotionReveal direction="left">
        <section className="border border-[#d8ddd8] bg-[#fbf8f2]/82 p-6">
          <p className="text-xs uppercase tracking-[0.28em] text-[#8b7f63]">
            Realtor call planner
          </p>
          <h1 className="font-headline mt-3 text-3xl font-bold tracking-[-0.06em] text-[#101616] sm:text-4xl">
            Keep call requests organized before backend scheduling arrives.
          </h1>
          <p className="mt-4 text-sm leading-7 text-[#52605d]">
            {client ? `Focused on ${client}` : "Open from client cards and inquiry actions."}
            {property ? ` Property: ${property}.` : ""}
          </p>
        </section>
      </MotionReveal>

      <div className="grid gap-5 md:grid-cols-3">
        {["Pending call requests", "Confirmed time slots", "Post-call follow-up"].map((item) => (
          <MotionReveal
            key={item}
            direction="left"
            className="border border-[#d8ddd8] bg-[#fbf8f2]/82 p-5"
          >
            <p className="text-lg font-semibold text-[#101616]">{item}</p>
            <p className="mt-3 text-sm leading-7 text-[#52605d]">
              This frontend block is ready for real scheduling data once backend work starts.
            </p>
          </MotionReveal>
        ))}
      </div>
    </div>
  );
}
