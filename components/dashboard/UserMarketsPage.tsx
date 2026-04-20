import Image from "next/image";
import Link from "next/link";
import MotionReveal from "@/components/home/MotionReveal";
import { marketProducts, properties } from "@/components/listings/listings-data";

export default function UserMarketsPage() {
  return (
    <div className="space-y-6">
      <MotionReveal direction="left">
        <section className="border border-[#d8ddd8] bg-[#123b35] p-6 text-white">
          <p className="text-xs uppercase tracking-[0.28em] text-[#f2df98]">
            Market view
          </p>
          <h1 className="font-headline mt-3 text-4xl font-bold tracking-[-0.06em]">
            Market products should live in the user app too.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/76">
            Yes, a user-side market page is useful. It gives buyers context for
            pricing, city movement, and why certain listings are being surfaced.
          </p>
        </section>
      </MotionReveal>

      <div className="grid gap-5 xl:grid-cols-[0.92fr_1.08fr]">
        <MotionReveal
          direction="left"
          className="border border-[#d8ddd8] bg-[#fbf8f2]/80 p-6"
        >
          <p className="font-headline text-3xl font-bold tracking-[-0.05em] text-[#101616]">
            Current market products
          </p>
          <div className="mt-6 space-y-3">
            {marketProducts.map((product) => (
              <div
                key={product.title}
                className="border border-[#d8ddd8] bg-white/60 p-4"
              >
                <p className="text-sm font-semibold text-[#101616]">
                  {product.title}
                </p>
                <p className="mt-1 text-sm leading-7 text-[#52605d]">
                  {product.description}
                </p>
              </div>
            ))}
          </div>
        </MotionReveal>

        <MotionReveal
          direction="right"
          className="border border-[#d8ddd8] bg-[#fbf8f2]/80 p-6"
        >
          <p className="font-headline text-3xl font-bold tracking-[-0.05em] text-[#101616]">
            Suggested insight feed
          </p>
          <div className="mt-6 grid gap-4">
            {properties.slice(0, 3).map((property) => (
              <Link
                key={property.slug}
                href={`/listings/${property.slug}`}
                className="overflow-hidden border border-[#d8ddd8] bg-white/60 transition hover:-translate-y-0.5 hover:border-[#0f5c50]"
              >
                <div className="flex flex-col sm:flex-row">
                  <div className="relative h-40 w-full sm:h-auto sm:w-44">
                    <Image
                      src={property.image}
                      alt={property.name}
                      fill
                      sizes="(max-width: 640px) 100vw, 176px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 p-4">
                    <p className="text-sm font-semibold text-[#101616]">
                      {property.name}
                    </p>
                    <p className="mt-1 text-sm text-[#52605d]">
                      {property.neighborhood}, {property.city}
                    </p>
                    <p className="mt-3 text-xs uppercase tracking-[0.24em] text-[#8b7f63]">
                      Ref {property.reference}
                    </p>
                    <p className="mt-3 text-sm leading-7 text-[#52605d]">
                      {property.summary}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </MotionReveal>
      </div>
    </div>
  );
}
