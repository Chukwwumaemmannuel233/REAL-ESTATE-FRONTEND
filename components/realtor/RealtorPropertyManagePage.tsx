import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import MotionReveal from "@/components/home/MotionReveal";
import { getPropertyBySlug } from "@/components/listings/listings-data";

type RealtorPropertyManagePageProps = {
  slug: string;
  panel?: string;
};

export default function RealtorPropertyManagePage({
  slug,
  panel,
}: RealtorPropertyManagePageProps) {
  const property = getPropertyBySlug(slug);

  if (!property) {
    notFound();
  }

  const activePanel = panel || "overview";

  return (
    <div className="space-y-6">
      <MotionReveal direction="left">
        <section className="grid gap-5 border border-[#d8ddd8] bg-[#fbf8f2]/82 p-6 lg:grid-cols-[320px_1fr]">
          <div className="relative min-h-72 overflow-hidden border border-[#d8ddd8]">
            <Image
              src={property.image}
              alt={property.name}
              fill
              sizes="(max-width: 1024px) 100vw, 320px"
              className="object-cover"
            />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-[#8b7f63]">
              Listing management
            </p>
            <h1 className="clamp-2 font-headline mt-3 text-3xl font-bold tracking-[-0.06em] text-[#101616] sm:text-4xl">
              {property.name}
            </h1>
            <p className="clamp-1 mt-2 text-sm text-[#52605d]">
              {property.neighborhood}, {property.city}
            </p>
            <p className="clamp-3 mt-4 text-sm leading-7 text-[#52605d]">
              {property.summary}
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              {[
                { label: "Overview", value: "overview" },
                { label: "Publish", value: "publish" },
                { label: "Viewings", value: "viewings" },
              ].map((item) => (
                <Link
                  key={item.value}
                  href={`/realtor/properties/${property.slug}?panel=${item.value}`}
                  className={`px-4 py-3 text-sm font-medium transition ${
                    activePanel === item.value
                      ? "bg-[#7b5c24] text-white"
                      : "border border-[#d8ddd8] bg-white/78 text-[#101616] hover:bg-white"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </section>
      </MotionReveal>

      <div className="grid gap-5 xl:grid-cols-[0.92fr_1.08fr]">
        <MotionReveal
          direction="left"
          className="border border-[#d8ddd8] bg-[#fbf8f2]/82 p-6"
        >
          <p className="font-headline text-2xl font-bold text-[#101616]">
            {activePanel === "publish"
              ? "Publication controls"
              : activePanel === "viewings"
                ? "Viewing workflow"
                : "Listing overview"}
          </p>
          <div className="mt-5 grid gap-3">
            {(activePanel === "publish"
              ? [
                  "Listing headline approved",
                  "Gallery quality confirmed",
                  "Private/public status decision",
                  "Price visibility confirmation",
                ]
              : activePanel === "viewings"
                ? [
                    "Buyer shortlist linked",
                    "Preferred viewing windows",
                    "Call-first or tour-first path",
                    "Follow-up notes and reminders",
                  ]
                : [
                    "Media completeness and image order",
                    "Pricing and availability review",
                    "Agent ownership and routing",
                    "Public page accuracy",
                  ]).map((item) => (
              <div
                key={item}
                className="border border-[#d8ddd8] bg-white/70 p-4 text-sm leading-7 text-[#52605d]"
              >
                {item}
              </div>
            ))}
          </div>
        </MotionReveal>

        <MotionReveal
          direction="right"
          className="border border-[#d8ddd8] bg-[#fbf8f2]/82 p-6"
        >
          <p className="font-headline text-2xl font-bold text-[#101616]">
            Working actions
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href={`/listings/${property.slug}`}
              className="bg-[#7b5c24] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#664a1d]"
            >
              View public listing
            </Link>
            <Link
              href={`/realtor/messages?property=${encodeURIComponent(property.name)}`}
              className="border border-[#d8ddd8] bg-white/78 px-4 py-3 text-sm font-medium text-[#101616] transition hover:bg-white"
            >
              Open messages
            </Link>
            <Link
              href={`/realtor/calls?property=${encodeURIComponent(property.name)}`}
              className="border border-[#d8ddd8] bg-white/78 px-4 py-3 text-sm font-medium text-[#101616] transition hover:bg-white"
            >
              Manage calls
            </Link>
          </div>
        </MotionReveal>
      </div>
    </div>
  );
}
