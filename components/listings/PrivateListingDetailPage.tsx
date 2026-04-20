import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import MotionReveal from "@/components/home/MotionReveal";
import AgentAssistPanel from "@/components/dashboard/AgentAssistPanel";
import { getPropertyBySlug, properties } from "./listings-data";

type PrivateListingDetailPageProps = {
  slug: string;
};

export default function PrivateListingDetailPage({
  slug,
}: PrivateListingDetailPageProps) {
  const property = getPropertyBySlug(slug);

  if (!property) {
    notFound();
  }

  const related = properties.filter((item) => item.slug !== property.slug).slice(0, 3);

  return (
    <div className="space-y-6">
      <MotionReveal direction="left">
        <section className="border border-[#d8ddd8] bg-[#123b35] p-6 text-white sm:p-8">
          <p className="text-xs uppercase tracking-[0.28em] text-[#f2df98]">
            Private property view
          </p>
          <h1 className="font-headline mt-3 text-3xl font-bold tracking-[-0.06em] sm:text-4xl">
            {property.name}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-white/76">
            {property.neighborhood}, {property.city}. Ref {property.reference}.
          </p>
        </section>
      </MotionReveal>

      <div className="grid gap-5 xl:grid-cols-[1.12fr_0.88fr]">
        <MotionReveal
          direction="left"
          className="overflow-hidden border border-[#d8ddd8] bg-[#fbf8f2]/82"
        >
          <div className="relative min-h-[22rem]">
            <Image
              src={property.image}
              alt={property.name}
              fill
              priority
              sizes="(max-width: 1280px) 100vw, 55vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.06),rgba(0,0,0,0.58))]" />
            <div className="absolute inset-x-0 bottom-0 grid gap-4 bg-[linear-gradient(180deg,transparent,rgba(12,21,18,0.95))] p-5 text-white sm:grid-cols-[1fr_auto]">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-[#f2df98]">
                  {property.status}
                </p>
                <p className="font-headline mt-2 text-2xl font-bold tracking-[-0.05em] sm:text-3xl">
                  {property.price}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-3">
                <Metric label="Bedrooms" value={String(property.beds)} />
                <Metric label="Bathrooms" value={String(property.baths)} />
                <Metric label="Area" value={property.area} />
              </div>
            </div>
          </div>
        </MotionReveal>

        <MotionReveal
          direction="right"
          className="border border-[#d8ddd8] bg-[#fbf8f2]/82 p-6"
        >
          <Link
            href={`/agents/${property.agent.slug}`}
            className="flex items-center gap-4 border border-[#d8ddd8] bg-white/60 p-4 transition hover:border-[#0f5c50]"
          >
            <div className="relative h-16 w-16 overflow-hidden rounded-full">
              <Image
                src={property.agent.image}
                alt={property.agent.name}
                fill
                sizes="64px"
                className="object-cover"
              />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-[#101616]">
                {property.agent.name}
              </p>
              <p className="mt-1 text-sm text-[#52605d]">{property.agent.title}</p>
              <p className="text-xs uppercase tracking-[0.18em] text-[#8b7f63]">
                {property.agent.agency}
              </p>
            </div>
          </Link>

          <div className="mt-5 space-y-4">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-[#8b7f63]">
                Property summary
              </p>
              <p className="mt-3 text-sm leading-7 text-[#52605d]">
                {property.summary}
              </p>
            </div>

            <div className="grid gap-3">
              {property.highlights.map((highlight) => (
                <div
                  key={highlight}
                  className="border border-[#d8ddd8] bg-white/58 p-4 text-sm leading-7 text-[#52605d]"
                >
                  {highlight}
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2">
              {property.amenities.map((amenity) => (
                <span
                  key={amenity}
                  className="border border-[#d8ddd8] bg-white/70 px-3 py-2 text-xs font-medium text-[#52605d]"
                >
                  {amenity}
                </span>
              ))}
            </div>
          </div>
        </MotionReveal>
      </div>

      <MotionReveal direction="left">
        <section className="border border-[#d8ddd8] bg-[#fbf8f2]/82 p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-[#8b7f63]">
                Full room gallery
              </p>
              <h2 className="font-headline mt-3 text-2xl font-bold tracking-[-0.05em] text-[#101616] sm:text-3xl">
                Bedroom, bathroom, parlour, and shared spaces
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-[#52605d]">
              When the backend is live, each required room image can be enforced
              before a listing becomes publishable.
            </p>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {property.gallery.map((image) => (
              <div key={image.label} className="overflow-hidden border border-[#d8ddd8] bg-white/68">
                <div className="relative h-56">
                  <Image
                    src={image.src}
                    alt={image.label}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="border-t border-[#d8ddd8] p-4">
                  <p className="text-sm font-semibold text-[#101616]">{image.label}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </MotionReveal>

      <div className="grid gap-5 xl:grid-cols-[1.05fr_0.95fr]">
        <MotionReveal direction="left">
          <AgentAssistPanel
            agentSlug={property.agent.slug}
            agentName={property.agent.name}
            propertyName={property.name}
          />
        </MotionReveal>

        <MotionReveal
          direction="right"
          className="border border-[#d8ddd8] bg-[#fbf8f2]/82 p-6"
        >
          <p className="text-xs uppercase tracking-[0.28em] text-[#8b7f63]">
            Reach out options
          </p>
          <div className="mt-4 grid gap-3">
            {[
              "Want to reach out privately about this property?",
              "Need a call with the agent or realtor?",
              "Prefer chat before you commit to a viewing?",
            ].map((item) => (
              <div
                key={item}
                className="border border-[#d8ddd8] bg-white/62 p-4 text-sm leading-7 text-[#52605d]"
              >
                {item}
              </div>
            ))}
          </div>
          <Link
            href="/user/inquiries"
            className="mt-5 inline-flex bg-[#0f5c50] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#0c4c42]"
          >
            Open inquiry center
          </Link>
        </MotionReveal>
      </div>

      <MotionReveal direction="left">
        <section className="border border-[#d8ddd8] bg-[#fbf8f2]/82 p-6">
          <p className="text-xs uppercase tracking-[0.28em] text-[#8b7f63]">
            Nearby alternatives
          </p>
          <div className="mt-5 grid gap-4 lg:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/user/listings/${item.slug}`}
                className="overflow-hidden border border-[#d8ddd8] bg-white/65 transition hover:-translate-y-0.5 hover:border-[#0f5c50]"
              >
                <div className="relative h-52">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-5">
                  <p className="text-lg font-semibold text-[#101616]">{item.name}</p>
                  <p className="mt-1 text-sm text-[#52605d]">
                    {item.neighborhood}, {item.city}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-[#52605d]">{item.summary}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </MotionReveal>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="border border-white/16 bg-white/8 px-3 py-2 text-center backdrop-blur-sm">
      <p className="text-xs uppercase tracking-[0.18em] text-white/58">{label}</p>
      <p className="mt-2 text-sm font-semibold text-white">{value}</p>
    </div>
  );
}
