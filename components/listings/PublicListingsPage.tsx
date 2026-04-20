"use client";

import { useMemo, useState } from "react";
import MotionReveal from "@/components/home/MotionReveal";
import PublicFooter from "@/components/shared/PublicFooter";
import PublicHeader from "@/components/shared/PublicHeader";
import PropertyCard from "./PropertyCard";
import { marketProducts, properties } from "./listings-data";

export default function PublicListingsPage() {
  const [query, setQuery] = useState("");
  const [city, setCity] = useState("All cities");
  const [status, setStatus] = useState("All statuses");

  const cities = useMemo(
    () => ["All cities", ...Array.from(new Set(properties.map((property) => property.city)))],
    []
  );
  const statuses = useMemo(
    () => ["All statuses", ...Array.from(new Set(properties.map((property) => property.status)))],
    []
  );
  const filteredProperties = useMemo(
    () =>
      properties.filter((property) => {
        const matchesQuery =
          !query.trim() ||
          `${property.name} ${property.neighborhood} ${property.city}`
            .toLowerCase()
            .includes(query.toLowerCase());
        const matchesCity = city === "All cities" || property.city === city;
        const matchesStatus = status === "All statuses" || property.status === status;

        return matchesQuery && matchesCity && matchesStatus;
      }),
    [city, query, status]
  );

  return (
    <main className="overflow-x-hidden bg-[var(--background)] text-[var(--foreground)]">
      <section className="px-4 pt-4 sm:px-6 sm:pt-6">
        <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/15 bg-[#0b1513] p-3 shadow-[0_40px_120px_rgba(0,0,0,0.28)] sm:p-4 md:p-6">
          <PublicHeader theme="dark" />

          <div className="mt-4 grid gap-4 lg:grid-cols-[1.1fr_0.9fr] lg:gap-6">
            <MotionReveal
              direction="left"
              className="rounded-[1.75rem] border border-white/15 bg-[linear-gradient(180deg,rgba(255,255,255,0.07),rgba(255,255,255,0.02))] p-6 sm:p-8 md:p-10"
            >
              <p className="text-xs font-medium uppercase tracking-[0.28em] text-[#f2df98]">
                Property collection
              </p>
              <h1 className="font-headline mt-4 max-w-3xl text-4xl font-extrabold tracking-[-0.06em] text-white sm:text-5xl md:text-6xl">
                Curated listings for buyers who want better options, not more noise.
              </h1>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-white/68 sm:text-base">
                Explore a tighter set of premium residences, private releases,
                and design-led homes. Detailed contact, saved access, and gated
                actions continue after login.
              </p>

              <div className="mt-6 grid gap-3 lg:grid-cols-[1.15fr_0.85fr_0.85fr]">
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search by property, district, or city"
                  className="border border-white/15 bg-white/8 px-4 py-3 text-sm text-white outline-none placeholder:text-white/44 transition focus:border-[#f2df98]"
                />
                <select
                  value={city}
                  onChange={(event) => setCity(event.target.value)}
                  className="border border-white/15 bg-white/8 px-4 py-3 text-sm text-white outline-none transition focus:border-[#f2df98]"
                >
                  {cities.map((option) => (
                    <option key={option} value={option} className="text-[#101616]">
                      {option}
                    </option>
                  ))}
                </select>
                <select
                  value={status}
                  onChange={(event) => setStatus(event.target.value)}
                  className="border border-white/15 bg-white/8 px-4 py-3 text-sm text-white outline-none transition focus:border-[#f2df98]"
                >
                  {statuses.map((option) => (
                    <option key={option} value={option} className="text-[#101616]">
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                {[
                  "Verified inventory",
                  "Private release homes",
                  "Location-aware matching",
                ].map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/12 bg-white/8 px-4 py-2 text-sm text-white/82"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </MotionReveal>

            <MotionReveal
              direction="right"
              className="grid gap-4 rounded-[1.75rem] border border-white/15 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))] p-5 sm:p-6"
            >
              <div className="rounded-[1.5rem] border border-white/12 bg-black/16 p-5">
                <p className="text-xs uppercase tracking-[0.28em] text-[#f2df98]">
                  Inventory pulse
                </p>
                <div className="mt-4 grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
                  <Stat label="Active properties" value="24" />
                  <Stat label="Private releases" value="08" />
                  <Stat label="Avg. response" value="2 hrs" />
                </div>
              </div>
              <div className="rounded-[1.5rem] border border-white/12 bg-white/6 p-5">
                <p className="font-headline text-xl font-bold text-white">
                  What opens after login
                </p>
                <p className="mt-3 text-sm leading-7 text-white/70">
                  Save homes, unlock private listing notes, contact a realtor,
                  and move listings into your personal dashboard.
                </p>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-8">
          <MotionReveal direction="left">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-[#8b7f63]">
                  Live curation
                </p>
                <h2 className="font-headline mt-3 text-3xl font-bold tracking-[-0.05em] text-[#101616] sm:text-4xl">
                  Public listing preview
                </h2>
              </div>
              <p className="max-w-xl text-sm leading-7 text-[#52605d]">
                A high-trust preview of the property quality, pricing, and
                locations your platform will organize for signed-in clients.
              </p>
            </div>
          </MotionReveal>

          <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
            {filteredProperties.map((property, index) => (
              <MotionReveal
                key={property.slug}
                direction={index % 2 === 0 ? "left" : "right"}
              >
                <PropertyCard
                  property={property}
                  href={`/listings/${property.slug}`}
                />
              </MotionReveal>
            ))}
          </div>

          <div className="grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
            <MotionReveal
              direction="left"
              className="rounded-[1.75rem] border border-[#d8ddd8] bg-[#fbf8f2]/78 p-6 backdrop-blur-sm"
            >
              <p className="font-headline text-2xl font-bold tracking-[-0.04em] text-[#101616]">
                Market products attached to listings
              </p>
              <div className="mt-5 space-y-3">
                {marketProducts.map((product) => (
                  <div
                    key={product.title}
                    className="rounded-[1.25rem] border border-[#d8ddd8] bg-white/55 p-4"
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
              className="rounded-[1.75rem] border border-[#d8ddd8] bg-[#123b35] p-6 text-white"
            >
              <p className="text-xs uppercase tracking-[0.28em] text-[#f2df98]">
                Next stage
              </p>
              <h3 className="font-headline mt-3 text-3xl font-bold tracking-[-0.05em]">
                Signed-in users should continue into a real working app.
              </h3>
              <p className="mt-4 text-sm leading-7 text-white/74">
                That means dashboard access, saved homes, inquiry tracking,
                market notes, and profile-level preferences rather than a static
                marketing experience.
              </p>
            </MotionReveal>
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

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[1.25rem] border border-white/12 bg-white/6 p-4">
      <p className="text-2xl font-semibold text-white">{value}</p>
      <p className="mt-1 text-sm text-white/70">{label}</p>
    </div>
  );
}
