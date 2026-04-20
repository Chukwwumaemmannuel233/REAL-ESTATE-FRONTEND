import Image from "next/image";
import { notFound } from "next/navigation";
import MotionReveal from "@/components/home/MotionReveal";
import { getPropertyBySlug } from "@/components/listings/listings-data";

type AdminPropertyReviewPageProps = {
  slug: string;
  panel?: string;
};

export default function AdminPropertyReviewPage({
  slug,
  panel,
}: AdminPropertyReviewPageProps) {
  const property = getPropertyBySlug(slug);

  if (!property) {
    notFound();
  }

  const activePanel = panel || "overview";

  return (
    <div className="space-y-6">
      <MotionReveal direction="left">
        <section className="grid gap-5 border border-[#d7dad9] bg-[#f2f4f3]/88 p-6 lg:grid-cols-[320px_1fr]">
          <div className="relative min-h-72 overflow-hidden border border-[#d7dad9]">
            <Image
              src={property.image}
              alt={property.name}
              fill
              sizes="(max-width: 1024px) 100vw, 320px"
              className="object-cover"
            />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-[#5c746c]">
              Admin property review
            </p>
            <h1 className="clamp-2 font-headline mt-3 text-3xl font-bold tracking-[-0.06em] text-[#101616] sm:text-4xl">
              {property.name}
            </h1>
            <p className="clamp-1 mt-2 text-sm text-[#52605d]">
              {property.neighborhood}, {property.city}
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {(activePanel === "media"
                ? ["Gallery sequence", "Room coverage", "Image quality", "Exterior completeness"]
                : activePanel === "moderation"
                  ? ["Status moderation", "Price visibility", "Ownership check", "Compliance note"]
                  : ["Agent ownership", "Public accuracy", "Media count", "Market placement"]).map((item) => (
                <div
                  key={item}
                  className="border border-[#d7dad9] bg-white/78 p-4 text-sm text-[#52605d]"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>
      </MotionReveal>
    </div>
  );
}
