import Link from "next/link";
import MotionReveal from "@/components/home/MotionReveal";
import { realtorClients } from "./realtor-data";

export default function RealtorClientsPage() {
  return (
    <div className="space-y-6">
      <MotionReveal direction="left">
        <section className="border border-[#d8ddd8] bg-[#fbf8f2]/82 p-6">
          <p className="text-xs uppercase tracking-[0.28em] text-[#8b7f63]">
            Client relationships
          </p>
          <h1 className="font-headline mt-3 text-3xl font-bold tracking-[-0.06em] text-[#101616] sm:text-4xl">
            Keep the buyer pipeline visible and organized.
          </h1>
        </section>
      </MotionReveal>

      <div className="grid gap-5 xl:grid-cols-3">
        {realtorClients.map((client, index) => (
          <MotionReveal
            key={client.name}
            direction={index % 2 === 0 ? "left" : "right"}
            className="border border-[#d8ddd8] bg-[#fbf8f2]/82 p-5"
          >
            <p className="clamp-1 text-lg font-semibold text-[#101616]">{client.name}</p>
            <p className="clamp-1 mt-1 text-sm text-[#52605d]">{client.market}</p>
            <span className="mt-4 inline-flex border border-[#d8ddd8] bg-[#f3ede0] px-3 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#7b5c24]">
              {client.stage}
            </span>
            <p className="clamp-3 mt-4 text-sm leading-7 text-[#52605d]">{client.note}</p>
            <p className="clamp-2 mt-3 text-sm font-medium text-[#101616]">
              Next: {client.nextStep}
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                href={`/realtor/messages?client=${encodeURIComponent(client.name)}`}
                className="bg-[#7b5c24] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#664a1d]"
              >
                Open conversation
              </Link>
              <Link
                href={`/realtor/calls?client=${encodeURIComponent(client.name)}`}
                className="border border-[#d8ddd8] bg-white/72 px-4 py-3 text-sm font-medium text-[#101616] transition hover:bg-white"
              >
                Schedule call
              </Link>
            </div>
          </MotionReveal>
        ))}
      </div>
    </div>
  );
}
