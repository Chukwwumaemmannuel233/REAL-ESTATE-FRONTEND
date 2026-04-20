import Image from "next/image";
import Link from "next/link";
import type { Property } from "./listings-data";

type PropertyCardProps = {
  property: Property;
  href: string;
};

export default function PropertyCard({ property, href }: PropertyCardProps) {
  return (
    <article className="overflow-hidden border border-[#d8ddd8] bg-[#fbf8f2]/78 shadow-[0_20px_50px_rgba(16,22,22,0.05)] backdrop-blur-sm">
      <div className="relative h-64">
        <Image
          src={property.image}
          alt={property.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.04),rgba(0,0,0,0.5))]" />
        <div className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/20 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
          {property.status}
        </div>
        <div className="absolute right-4 top-4 rounded-full bg-[#d4af37] px-3 py-1 text-xs font-semibold text-[#101616]">
          Match {property.matchScore}
        </div>
      </div>

      <div className="space-y-5 p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="clamp-2 font-headline text-2xl font-bold tracking-[-0.04em] text-[#101616]">
              {property.name}
            </p>
            <p className="clamp-1 mt-1 text-sm text-[#52605d]">
              {property.neighborhood}, {property.city}
            </p>
            <p className="mt-2 text-xs uppercase tracking-[0.24em] text-[#8b7f63]">
              Ref {property.reference}
            </p>
          </div>
          <p className="shrink-0 font-headline text-xl font-bold text-[#0f5c50]">
            {property.price}
          </p>
        </div>

        <p className="clamp-3 text-sm leading-7 text-[#52605d]">{property.summary}</p>

        <Link
          href={`/agents/${property.agent.slug}`}
          className="flex items-center gap-3 border border-[#d8ddd8] bg-white/55 px-3 py-3 transition hover:border-[#0f5c50]"
        >
          <div className="relative h-12 w-12 overflow-hidden rounded-full">
            <Image
              src={property.agent.image}
              alt={property.agent.name}
              fill
              sizes="48px"
              className="object-cover"
            />
          </div>
          <div className="min-w-0">
            <p className="clamp-1 text-sm font-semibold text-[#101616]">
              {property.agent.name}
            </p>
            <p className="clamp-1 text-xs text-[#52605d]">
              {property.agent.title}, {property.agent.agency}
            </p>
          </div>
        </Link>

        <div className="flex flex-wrap gap-2 text-sm text-[#101616]">
          <span className="rounded-full bg-white/70 px-3 py-2">
            {property.beds} beds
          </span>
          <span className="rounded-full bg-white/70 px-3 py-2">
            {property.baths} baths
          </span>
          <span className="rounded-full bg-white/70 px-3 py-2">
            {property.area}
          </span>
        </div>

        <Link
          href={href}
          className="inline-flex rounded-full bg-[#0f5c50] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0c4c42]"
        >
          View property
        </Link>
      </div>
    </article>
  );
}
