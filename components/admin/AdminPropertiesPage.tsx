import Image from "next/image";
import Link from "next/link";
import MotionReveal from "@/components/home/MotionReveal";
import { properties } from "@/components/listings/listings-data";

export default function AdminPropertiesPage() {
  return (
    <div className="space-y-6">
      <MotionReveal direction="left">
        <section className="border border-[#d7dad9] bg-[#f2f4f3]/88 p-6">
          <p className="text-xs uppercase tracking-[0.28em] text-[#5c746c]">
            Inventory administration
          </p>
          <h1 className="font-headline mt-3 text-3xl font-bold tracking-[-0.06em] text-[#101616] sm:text-4xl">
            Review listing quality, ownership, and publication readiness.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-[#52605d]">
            This view is where admin checks gallery completeness, agent ownership,
            status, and public visibility before backend workflows take over.
          </p>
        </section>
      </MotionReveal>

      <div className="space-y-4">
        {properties.map((property, index) => (
          <MotionReveal
            key={property.slug}
            direction={index % 2 === 0 ? "left" : "right"}
            className="overflow-hidden border border-[#d7dad9] bg-[#f2f4f3]/88"
          >
            <div className="grid gap-0 lg:grid-cols-[240px_1fr]">
              <div className="relative min-h-64">
                <Image
                  src={property.image}
                  alt={property.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 240px"
                  className="object-cover"
                />
              </div>
              <div className="space-y-5 p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="border border-[#d7dad9] bg-white/78 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#123b35]">
                    {property.status}
                  </span>
                  <span className="border border-[#d7dad9] bg-[#eaf0ee] px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#52605d]">
                    {property.reference}
                  </span>
                  <span className="border border-[#d7dad9] bg-[#eef2ef] px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#52605d]">
                    {property.gallery.length} gallery images
                  </span>
                </div>

                <div className="grid gap-4 xl:grid-cols-[1fr_auto]">
                  <div className="min-w-0">
                    <p className="clamp-2 text-xl font-semibold text-[#101616]">{property.name}</p>
                    <p className="clamp-1 mt-1 text-sm text-[#52605d]">
                      {property.neighborhood}, {property.city}
                    </p>
                    <p className="clamp-3 mt-3 text-sm leading-7 text-[#52605d]">
                      {property.summary}
                    </p>
                  </div>
                  <div className="grid gap-2 text-sm text-[#52605d] xl:text-right">
                    <p className="font-semibold text-[#101616]">{property.price}</p>
                    <p>{property.beds} beds</p>
                    <p>{property.baths} baths</p>
                    <p>{property.area}</p>
                  </div>
                </div>

                <div className="grid gap-3 md:grid-cols-3">
                  <div className="border border-[#d7dad9] bg-white/75 p-4 text-sm leading-7 text-[#52605d]">
                    Owner: <span className="font-semibold text-[#101616]">{property.agent.name}</span>
                  </div>
                  <div className="border border-[#d7dad9] bg-white/75 p-4 text-sm leading-7 text-[#52605d]">
                    Agency: <span className="font-semibold text-[#101616]">{property.agent.agency}</span>
                  </div>
                  <div className="border border-[#d7dad9] bg-white/75 p-4 text-sm leading-7 text-[#52605d]">
                    Market: <span className="font-semibold text-[#101616]">{property.agent.city}, {property.agent.country}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <Link
                    href={`/listings/${property.slug}`}
                    className="bg-[#123b35] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#0d2e2a]"
                  >
                    View public page
                  </Link>
                  <Link
                    href={`/admin/properties/${property.slug}?panel=media`}
                    className="border border-[#d7dad9] bg-white/78 px-4 py-3 text-sm font-medium text-[#101616] transition hover:bg-white"
                  >
                    Review media
                  </Link>
                  <Link
                    href={`/admin/properties/${property.slug}?panel=moderation`}
                    className="border border-[#d7dad9] bg-white/78 px-4 py-3 text-sm font-medium text-[#101616] transition hover:bg-white"
                  >
                    Moderate listing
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
