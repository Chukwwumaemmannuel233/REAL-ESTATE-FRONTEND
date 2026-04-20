import Image from "next/image";
import Link from "next/link";
import MotionReveal from "@/components/home/MotionReveal";
import { properties } from "@/components/listings/listings-data";

export default function UserSavedPage() {
  const saved = properties.slice(0, 3);

  return (
    <div className="space-y-6">
      <MotionReveal direction="left">
        <section className="border border-[#d8ddd8] bg-[#fbf8f2]/80 p-6">
          <p className="text-xs uppercase tracking-[0.28em] text-[#8b7f63]">
            Saved homes
          </p>
          <h1 className="font-headline mt-3 text-4xl font-bold tracking-[-0.06em] text-[#101616]">
            Shortlisted properties should stay easy to revisit.
          </h1>
        </section>
      </MotionReveal>

      <div className="grid gap-5 xl:grid-cols-3">
        {saved.map((property, index) => (
          <MotionReveal
            key={property.slug}
            direction={index % 2 === 0 ? "left" : "right"}
            className="overflow-hidden border border-[#d8ddd8] bg-[#fbf8f2]/80"
          >
            <div className="relative h-52">
              <Image
                src={property.image}
                alt={property.name}
                fill
                sizes="(max-width: 1280px) 100vw, 33vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.04),rgba(0,0,0,0.56))]" />
              <div className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/20 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                Ref {property.reference}
              </div>
            </div>
            <div className="p-5">
              <p className="clamp-2 font-headline text-2xl font-bold tracking-[-0.04em] text-[#101616]">
                {property.name}
              </p>
              <p className="clamp-1 mt-1 text-sm text-[#52605d]">
                {property.neighborhood}, {property.city}
              </p>
              <p className="clamp-3 mt-4 text-sm leading-7 text-[#52605d]">
                {property.summary}
              </p>
              <div className="mt-4 flex items-center justify-between text-sm">
                <span className="font-semibold text-[#0f5c50]">{property.price}</span>
                <span className="text-[#52605d]">Match {property.matchScore}</span>
              </div>
              <Link
                href={`/listings/${property.slug}`}
                className="mt-5 inline-flex rounded-full bg-[#0f5c50] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#0c4c42]"
              >
                Open listing
              </Link>
            </div>
          </MotionReveal>
        ))}
      </div>
    </div>
  );
}
