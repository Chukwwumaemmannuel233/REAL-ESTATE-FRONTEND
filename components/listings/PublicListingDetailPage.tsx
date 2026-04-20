import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import MotionReveal from "@/components/home/MotionReveal";
import PublicFooter from "@/components/shared/PublicFooter";
import PublicHeader from "@/components/shared/PublicHeader";
import { getPropertyBySlug, properties } from "./listings-data";

type PublicListingDetailPageProps = {
  slug: string;
};

export default function PublicListingDetailPage({
  slug,
}: PublicListingDetailPageProps) {
  const property = getPropertyBySlug(slug);

  if (!property) {
    notFound();
  }

  const related = properties.filter((item) => item.slug !== property.slug).slice(0, 3);

  return (
    <main className="overflow-x-hidden bg-[var(--background)] text-[var(--foreground)]">
      <section className="px-4 pt-4 sm:px-6 sm:pt-6">
        <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/15 bg-[#0b1513] p-3 shadow-[0_40px_120px_rgba(0,0,0,0.28)] sm:p-4 md:p-6">
          <PublicHeader theme="dark" />

          <div className="mt-4 grid gap-4 lg:grid-cols-[1.08fr_0.92fr] lg:gap-6">
            <MotionReveal
              direction="left"
              className="relative min-h-[24rem] overflow-hidden rounded-[1.75rem] border border-white/15 sm:min-h-[32rem]"
            >
              <Image
                src={property.image}
                alt={property.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.06),rgba(0,0,0,0.62))]" />
              <div className="absolute inset-x-4 bottom-4 rounded-[1.5rem] border border-white/20 bg-black/20 p-5 backdrop-blur-sm sm:inset-x-6 sm:bottom-6">
                <p className="text-xs uppercase tracking-[0.28em] text-[#f2df98]">
                  {property.status}
                </p>
                <p className="font-headline mt-3 text-3xl font-bold tracking-[-0.05em] text-white">
                  {property.name}
                </p>
                <p className="mt-2 text-sm text-white/70">
                  {property.neighborhood}, {property.city}
                </p>
              </div>
            </MotionReveal>

            <MotionReveal
              direction="right"
              className="rounded-[1.75rem] border border-white/15 bg-[linear-gradient(180deg,rgba(255,255,255,0.07),rgba(255,255,255,0.02))] p-6 sm:p-8"
            >
              <p className="text-xs uppercase tracking-[0.28em] text-[#f2df98]">
                Property summary
              </p>
              <h1 className="font-headline mt-4 text-4xl font-extrabold tracking-[-0.06em] text-white">
                {property.price}
              </h1>
              <p className="mt-4 text-sm leading-7 text-white/72">
                {property.summary}
              </p>

              <div className="mt-6 flex flex-wrap gap-3 text-sm text-white">
                <Badge label={`${property.beds} beds`} />
                <Badge label={`${property.baths} baths`} />
                <Badge label={property.area} />
                <Badge label={`Match ${property.matchScore}`} />
              </div>

              <div className="mt-8 rounded-[1.5rem] border border-white/12 bg-white/6 p-5">
                <p className="font-headline text-xl font-bold text-white">
                  Why it stands out
                </p>
                <div className="mt-4 space-y-3 text-sm leading-7 text-white/72">
                  {property.highlights.map((highlight) => (
                    <p key={highlight}>{highlight}</p>
                  ))}
                </div>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-8">
          <div className="grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
            <MotionReveal
              direction="left"
              className="rounded-[1.75rem] border border-[#d8ddd8] bg-[#fbf8f2]/78 p-6 backdrop-blur-sm"
            >
              <p className="font-headline text-2xl font-bold tracking-[-0.04em] text-[#101616]">
                Amenities
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                {property.amenities.map((amenity) => (
                  <span
                    key={amenity}
                    className="rounded-full border border-[#d8ddd8] bg-white/60 px-4 py-2 text-sm text-[#101616]"
                  >
                    {amenity}
                  </span>
                ))}
              </div>
            </MotionReveal>

            <MotionReveal
              direction="right"
              className="rounded-[1.75rem] border border-[#d8ddd8] bg-[#123b35] p-6 text-white"
            >
              <p className="text-xs uppercase tracking-[0.28em] text-[#f2df98]">
                Protected actions
              </p>
              <p className="font-headline mt-3 text-3xl font-bold tracking-[-0.05em]">
                Saved homes, inquiries, and private notes open after login.
              </p>
              <p className="mt-4 text-sm leading-7 text-white/74">
                This keeps the public page polished while the working client
                actions live in the authenticated area.
              </p>

              <Link
                href={`/agents/${property.agent.slug}`}
                className="mt-5 flex items-center gap-4 border border-white/16 bg-white/8 p-4 backdrop-blur-sm transition hover:border-white/30"
              >
                <div className="relative h-14 w-14 overflow-hidden rounded-full">
                  <Image
                    src={property.agent.image}
                    alt={property.agent.name}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{property.agent.name}</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.18em] text-white/64">
                    {property.agent.title}
                  </p>
                </div>
              </Link>
            </MotionReveal>
          </div>

          <MotionReveal direction="left">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-[#8b7f63]">
                  Also worth viewing
                </p>
                <h2 className="font-headline mt-3 text-3xl font-bold tracking-[-0.05em] text-[#101616]">
                  Nearby alternatives
                </h2>
              </div>
            </div>
          </MotionReveal>

          <div className="grid gap-5 lg:grid-cols-3">
            {related.map((item, index) => (
              <MotionReveal
                key={item.slug}
                direction={index % 2 === 0 ? "left" : "right"}
                className="rounded-[1.75rem] border border-[#d8ddd8] bg-[#fbf8f2]/78 p-5 backdrop-blur-sm"
              >
                <p className="font-headline text-2xl font-bold tracking-[-0.04em] text-[#101616]">
                  {item.name}
                </p>
                <p className="mt-1 text-sm text-[#52605d]">
                  {item.neighborhood}, {item.city}
                </p>
                <p className="mt-4 text-sm leading-7 text-[#52605d]">
                  {item.summary}
                </p>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-12 sm:px-6 sm:pb-16">
        <div className="mx-auto max-w-7xl">
          <PublicFooter />
        </div>
      </section>
    </main>
  );
}

function Badge({ label }: { label: string }) {
  return (
    <span className="rounded-full border border-white/16 bg-white/8 px-4 py-2">
      {label}
    </span>
  );
}
