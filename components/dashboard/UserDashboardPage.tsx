import Image from "next/image";
import MotionReveal from "@/components/home/MotionReveal";
import { marketProducts, properties } from "@/components/listings/listings-data";

export default function UserDashboardPage() {
  const featured = properties.slice(0, 3);
  const highlighted = properties[3];

  return (
    <div className="space-y-6">
      <MotionReveal direction="left">
        <section className="border border-[#d8ddd8] bg-[#123b35] p-6 text-white sm:p-8">
          <p className="text-xs uppercase tracking-[0.28em] text-[#f2df98]">
            Buyer dashboard
          </p>
          <h1 className="font-headline mt-3 text-3xl font-bold tracking-[-0.06em] sm:text-4xl">
            Your verified access starts here.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/76">
            Track saved homes, follow verified inventory, and move quickly on
            the properties that best match your current location access.
          </p>
        </section>
      </MotionReveal>

      <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {[
          ["Saved homes", "12"],
          ["Open inquiries", "03"],
          ["Verified listings", "24"],
          ["Market products", String(marketProducts.length)],
        ].map(([label, value], index) => (
          <MotionReveal
            key={label}
            direction={index % 2 === 0 ? "left" : "right"}
            className="border border-[#d8ddd8] bg-[#fbf8f2]/80 p-5"
          >
            <p className="text-3xl font-semibold text-[#101616]">{value}</p>
            <p className="mt-2 text-sm text-[#52605d]">{label}</p>
          </MotionReveal>
        ))}
      </section>

      <div className="grid gap-5 xl:grid-cols-[1.15fr_0.85fr]">
        <MotionReveal
          direction="left"
          className="border border-[#d8ddd8] bg-[#fbf8f2]/80 p-6"
        >
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-[#8b7f63]">
                Best matches
              </p>
              <h2 className="font-headline mt-3 text-2xl font-bold tracking-[-0.05em] text-[#101616] sm:text-3xl">
                Homes aligned to your current access
              </h2>
            </div>
          </div>

          <div className="mt-6 grid gap-4">
            {featured.map((property) => (
              <article
                key={property.slug}
                className="overflow-hidden border border-[#d8ddd8] bg-white/70"
              >
                <div className="grid gap-0 md:grid-cols-[220px_1fr]">
                  <div className="relative min-h-56">
                    <Image
                      src={property.image}
                      alt={property.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 220px"
                      className="object-cover"
                    />
                  </div>

                  <div className="p-4 sm:p-5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[#edf6f3] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0f5c50]">
                        {property.status}
                      </span>
                      <span className="rounded-full bg-[#f3ede0] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8b7f63]">
                        {property.reference}
                      </span>
                    </div>

                    <div className="mt-4 flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="clamp-2 text-lg font-semibold text-[#101616]">
                          {property.name}
                        </p>
                        <p className="clamp-1 mt-1 text-sm text-[#52605d]">
                          {property.neighborhood}, {property.city}
                        </p>
                      </div>
                      <div className="text-left sm:text-right">
                        <p className="text-lg font-semibold text-[#0f5c50]">
                          {property.price}
                        </p>
                        <p className="mt-1 text-xs uppercase tracking-[0.18em] text-[#8b7f63]">
                          Match {property.matchScore}
                        </p>
                      </div>
                    </div>

                    <p className="clamp-3 mt-4 text-sm leading-7 text-[#52605d]">
                      {property.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {property.amenities.slice(0, 3).map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-[#d8ddd8] bg-[#fbf8f2] px-3 py-1 text-xs font-medium text-[#52605d]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </MotionReveal>

        <div className="grid gap-5">
          <MotionReveal
            direction="right"
            className="overflow-hidden border border-[#d8ddd8] bg-[#fbf8f2]/80"
          >
            <div className="relative min-h-72">
              <Image
                src={highlighted.image}
                alt={highlighted.name}
                fill
                sizes="(max-width: 1280px) 100vw, 420px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#101616]/88 via-[#101616]/18 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <p className="text-xs uppercase tracking-[0.24em] text-white/70">
                  Featured watchlist home
                </p>
                <h2 className="clamp-2 font-headline mt-3 text-2xl font-bold tracking-[-0.05em]">
                  {highlighted.name}
                </h2>
                <p className="clamp-3 mt-2 text-sm leading-7 text-white/76">
                  {highlighted.summary}
                </p>
              </div>
            </div>
          </MotionReveal>

          <MotionReveal
            direction="right"
            className="border border-[#d8ddd8] bg-[#fbf8f2]/80 p-6"
          >
            <p className="text-xs uppercase tracking-[0.28em] text-[#8b7f63]">
              Market products
            </p>
            <h2 className="font-headline mt-3 text-2xl font-bold tracking-[-0.05em] text-[#101616] sm:text-3xl">
              Quick intelligence
            </h2>
            <div className="mt-6 space-y-3">
              {marketProducts.map((product) => (
                <div
                  key={product.title}
                  className="border border-[#d8ddd8] bg-white/60 p-4"
                >
                  <p className="clamp-1 text-sm font-semibold text-[#101616]">
                    {product.title}
                  </p>
                  <p className="clamp-2 mt-1 text-sm leading-7 text-[#52605d]">
                    {product.description}
                  </p>
                </div>
              ))}
            </div>
          </MotionReveal>
        </div>
      </div>
    </div>
  );
}
