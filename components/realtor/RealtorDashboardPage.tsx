import Image from "next/image";
import Link from "next/link";
import MotionReveal from "@/components/home/MotionReveal";
import { properties } from "@/components/listings/listings-data";
import {
  realtorActionQueue,
  realtorClients,
  realtorPropertyChecks,
  realtorStats,
} from "./realtor-data";

export default function RealtorDashboardPage() {
  const assignedProperties = properties.slice(0, 3);

  return (
    <div className="space-y-6">
      <MotionReveal direction="left">
        <section className="border border-[#d8ddd8] bg-[#7b5c24] p-6 text-white sm:p-8">
          <p className="text-xs uppercase tracking-[0.28em] text-[#f2df98]">
            Realtor dashboard
          </p>
          <h1 className="font-headline mt-3 text-3xl font-bold tracking-[-0.06em] sm:text-4xl">
            Manage listings, clients, and active inquiries from one place.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/76">
            This workspace is for the active realtor side: portfolio oversight,
            incoming demand, call follow-ups, and client movement.
          </p>
        </section>
      </MotionReveal>

      <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {realtorStats.map((item, index) => (
          <MotionReveal
            key={item.label}
            direction={index % 2 === 0 ? "left" : "right"}
            className="border border-[#d8ddd8] bg-[#fbf8f2]/82 p-5"
          >
            <p className="text-3xl font-semibold text-[#101616]">{item.value}</p>
            <p className="mt-2 text-sm text-[#52605d]">{item.label}</p>
          </MotionReveal>
        ))}
      </section>

      <div className="grid gap-5 xl:grid-cols-[1.02fr_0.98fr]">
        <MotionReveal
          direction="left"
          className="border border-[#d8ddd8] bg-[#fbf8f2]/82 p-6"
        >
          <p className="text-xs uppercase tracking-[0.28em] text-[#8b7f63]">
            Assigned properties
          </p>
          <h2 className="font-headline mt-3 text-2xl font-bold tracking-[-0.05em] text-[#101616] sm:text-3xl">
            Portfolio focus
          </h2>
          <div className="mt-6 grid gap-4">
            {assignedProperties.map((property) => (
              <div
                key={property.slug}
                className="grid gap-4 border border-[#d8ddd8] bg-white/65 p-4 sm:grid-cols-[180px_1fr]"
              >
                <div className="relative min-h-44 overflow-hidden border border-[#d8ddd8]">
                  <Image
                    src={property.image}
                    alt={property.name}
                    fill
                    sizes="(max-width: 640px) 100vw, 180px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="clamp-2 text-lg font-semibold text-[#101616]">{property.name}</p>
                  <p className="clamp-1 mt-1 text-sm text-[#52605d]">
                    {property.neighborhood}, {property.city}
                  </p>
                  <p className="clamp-3 mt-3 text-sm leading-7 text-[#52605d]">
                    {property.summary}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {realtorPropertyChecks.map((item) => (
                      <span
                        key={`${property.slug}-${item}`}
                        className="border border-[#d8ddd8] bg-[#f3ede0] px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#7b5c24]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </MotionReveal>

        <MotionReveal
          direction="right"
          className="border border-[#d8ddd8] bg-[#fbf8f2]/82 p-6"
        >
          <p className="text-xs uppercase tracking-[0.28em] text-[#8b7f63]">
            Client movement
          </p>
          <h2 className="font-headline mt-3 text-2xl font-bold tracking-[-0.05em] text-[#101616] sm:text-3xl">
            Current pipeline
          </h2>
          <div className="mt-6 space-y-4">
            {realtorClients.map((client) => (
              <div
                key={client.name}
                className="border border-[#d8ddd8] bg-white/62 p-4"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="clamp-1 text-sm font-semibold text-[#101616]">{client.name}</p>
                    <p className="clamp-1 mt-1 text-sm text-[#52605d]">{client.market}</p>
                  </div>
                  <span className="border border-[#d8ddd8] bg-[#f3ede0] px-3 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#7b5c24]">
                    {client.stage}
                  </span>
                </div>
                <p className="clamp-3 mt-3 text-sm leading-7 text-[#52605d]">{client.note}</p>
                <p className="clamp-2 mt-2 text-sm font-medium text-[#101616]">
                  Next: {client.nextStep}
                </p>
              </div>
            ))}
          </div>
        </MotionReveal>
      </div>

      <div className="grid gap-5 xl:grid-cols-[0.95fr_1.05fr]">
        <MotionReveal
          direction="left"
          className="border border-[#d8ddd8] bg-[#fbf8f2]/82 p-6"
        >
          <p className="text-xs uppercase tracking-[0.28em] text-[#8b7f63]">
            Action queue
          </p>
          <div className="mt-5 grid gap-4">
            {realtorActionQueue.map((item) => (
              <div key={item.title} className="border border-[#d8ddd8] bg-white/62 p-4">
                <p className="clamp-1 text-sm font-semibold text-[#101616]">{item.title}</p>
                <p className="clamp-2 mt-2 text-sm leading-7 text-[#52605d]">{item.detail}</p>
              </div>
            ))}
          </div>
        </MotionReveal>

        <MotionReveal
          direction="right"
          className="border border-[#d8ddd8] bg-[#fbf8f2]/82 p-6"
        >
          <p className="text-xs uppercase tracking-[0.28em] text-[#8b7f63]">
            Quick tools
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/realtor/properties"
              className="bg-[#7b5c24] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#664a1d]"
            >
              Manage listings
            </Link>
            <Link
              href="/realtor/inquiries"
              className="border border-[#d8ddd8] bg-white/72 px-4 py-3 text-sm font-medium text-[#101616] transition hover:bg-white"
            >
              Open inquiries
            </Link>
            <Link
              href="/realtor/clients"
              className="border border-[#d8ddd8] bg-white/72 px-4 py-3 text-sm font-medium text-[#101616] transition hover:bg-white"
            >
              Review clients
            </Link>
          </div>
        </MotionReveal>
      </div>
    </div>
  );
}
