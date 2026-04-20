import Image from "next/image";
import Link from "next/link";
import MotionReveal from "@/components/home/MotionReveal";
import { properties } from "@/components/listings/listings-data";

const realtorInquiries = [
  {
    slug: "azure-crest-villa",
    client: "Ada Nwosu",
    status: "Needs follow-up",
    request: "Wants a full gallery and a viewing window this week.",
  },
  {
    slug: "skyline-reserve",
    client: "Mason Reed",
    status: "Call booked",
    request: "Asked for a private call before travel plans are confirmed.",
  },
  {
    slug: "glassline-manor",
    client: "Chioma Bassey",
    status: "New inquiry",
    request: "Needs help understanding family layout and neighborhood fit.",
  },
];

export default function RealtorInquiriesPage() {
  const resolved = realtorInquiries
    .map((item) => {
      const property = properties.find((property) => property.slug === item.slug);
      return property ? { ...item, property } : null;
    })
    .filter((item) => item !== null);

  return (
    <div className="space-y-6">
      <MotionReveal direction="left">
        <section className="border border-[#d8ddd8] bg-[#fbf8f2]/82 p-6">
          <p className="text-xs uppercase tracking-[0.28em] text-[#8b7f63]">
            Realtor inquiry center
          </p>
          <h1 className="font-headline mt-3 text-3xl font-bold tracking-[-0.06em] text-[#101616] sm:text-4xl">
            Respond to incoming demand and keep trust moving.
          </h1>
        </section>
      </MotionReveal>

      <div className="space-y-4">
        {resolved.map(({ property, client, status, request }, index) => (
          <MotionReveal
            key={`${property.slug}-${client}`}
            direction={index % 2 === 0 ? "left" : "right"}
            className="overflow-hidden border border-[#d8ddd8] bg-[#fbf8f2]/82"
          >
            <div className="grid gap-0 md:grid-cols-[220px_1fr]">
              <div className="relative min-h-60">
                <Image
                  src={property.image}
                  alt={property.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 220px"
                  className="object-cover"
                />
              </div>
              <div className="space-y-4 p-5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0">
                    <p className="clamp-1 text-sm font-semibold text-[#101616]">{client}</p>
                    <p className="clamp-2 mt-1 text-sm text-[#52605d]">{property.name}</p>
                  </div>
                  <span className="border border-[#d8ddd8] bg-[#f3ede0] px-3 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#7b5c24]">
                    {status}
                  </span>
                </div>
                <p className="clamp-3 text-sm leading-7 text-[#52605d]">{request}</p>
                <div className="grid gap-3 sm:grid-cols-3">
                  {[
                    {
                      label: "Reply in messages",
                      href: `/realtor/messages?client=${encodeURIComponent(client)}&property=${encodeURIComponent(property.name)}`,
                    },
                    {
                      label: "Confirm viewing",
                      href: `/realtor/properties/${property.slug}?panel=viewings`,
                    },
                    {
                      label: "Move to call",
                      href: `/realtor/calls?client=${encodeURIComponent(client)}&property=${encodeURIComponent(property.name)}`,
                    },
                  ].map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="border border-[#d8ddd8] bg-white/65 p-4 text-sm leading-7 text-[#52605d] transition hover:bg-white"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href={`/realtor/clients`}
                    className="bg-[#7b5c24] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#664a1d]"
                  >
                    Open client profile
                  </Link>
                  <Link
                    href={`/listings/${property.slug}`}
                    className="border border-[#d8ddd8] bg-white/72 px-4 py-3 text-sm font-medium text-[#101616] transition hover:bg-white"
                  >
                    View property page
                  </Link>
                </div>
              </div>
            </div>
          </MotionReveal>
        ))}
      </div>
    </div>
  );
}
