import Image from "next/image";
import Link from "next/link";
import MotionReveal from "@/components/home/MotionReveal";
import { properties } from "@/components/listings/listings-data";

export default function RealtorPropertiesPage() {
  const assignedProperties = properties.slice(0, 5);

  return (
    <div className="space-y-6">
      <MotionReveal direction="left">
        <section className="border border-[#d8ddd8] bg-[#fbf8f2]/82 p-6">
          <p className="text-xs uppercase tracking-[0.28em] text-[#8b7f63]">
            Portfolio management
          </p>
          <h1 className="font-headline mt-3 text-3xl font-bold tracking-[-0.06em] text-[#101616] sm:text-4xl">
            Active properties assigned to this realtor
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-[#52605d]">
            Review listing coverage, property condition, media readiness, and
            the public detail view from one page.
          </p>
        </section>
      </MotionReveal>

      <div className="grid gap-5 xl:grid-cols-2">
        {assignedProperties.map((property, index) => (
          <MotionReveal
            key={property.slug}
            direction={index % 2 === 0 ? "left" : "right"}
            className="overflow-hidden border border-[#d8ddd8] bg-[#fbf8f2]/82"
          >
            <div className="grid gap-0 md:grid-cols-[220px_1fr]">
              <div className="relative min-h-64">
                <Image
                  src={property.image}
                  alt={property.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 220px"
                  className="object-cover"
                />
              </div>
              <div className="space-y-4 p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="border border-[#d8ddd8] bg-[#f3ede0] px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#7b5c24]">
                    {property.status}
                  </span>
                  <span className="border border-[#d8ddd8] bg-white/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#52605d]">
                    Ref {property.reference}
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="clamp-2 text-lg font-semibold text-[#101616]">{property.name}</p>
                  <p className="clamp-1 mt-1 text-sm text-[#52605d]">
                    {property.neighborhood}, {property.city}
                  </p>
                </div>
                <p className="clamp-3 text-sm leading-7 text-[#52605d]">{property.summary}</p>
                <div className="flex flex-wrap gap-2 text-sm text-[#52605d]">
                  <span>{property.price}</span>
                  <span>{property.beds} beds</span>
                  <span>{property.baths} baths</span>
                  <span>{property.area}</span>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href={`/listings/${property.slug}`}
                    className="bg-[#7b5c24] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#664a1d]"
                  >
                    View public detail
                  </Link>
                  <Link
                    href={`/realtor/properties/${property.slug}`}
                    className="border border-[#d8ddd8] bg-white/72 px-4 py-3 text-sm font-medium text-[#101616] transition hover:bg-white"
                  >
                    Edit listing
                  </Link>
                  <Link
                    href={`/realtor/properties/${property.slug}?panel=publish`}
                    className="border border-[#d8ddd8] bg-white/72 px-4 py-3 text-sm font-medium text-[#101616] transition hover:bg-white"
                  >
                    Publish controls
                  </Link>
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                  {[
                    "Media 100% complete",
                    "Viewing schedule available",
                    `Agent owner: ${property.agent.name}`,
                  ].map((item) => (
                    <div
                      key={`${property.slug}-${item}`}
                      className="border border-[#d8ddd8] bg-[#f3ede0] p-3 text-sm text-[#52605d]"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </MotionReveal>
        ))}
      </div>
    </div>
  );
}
