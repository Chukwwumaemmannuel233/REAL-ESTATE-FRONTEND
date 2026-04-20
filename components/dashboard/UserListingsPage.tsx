"use client";

import { useMemo, useState } from "react";
import MotionReveal from "@/components/home/MotionReveal";
import PropertyCard from "@/components/listings/PropertyCard";
import { properties } from "@/components/listings/listings-data";

export default function UserListingsPage() {
  const [query, setQuery] = useState("");
  const [city, setCity] = useState("All cities");
  const [beds, setBeds] = useState("Any beds");

  const cities = useMemo(
    () => ["All cities", ...Array.from(new Set(properties.map((property) => property.city)))],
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
        const matchesBeds =
          beds === "Any beds" || property.beds >= Number.parseInt(beds, 10);

        return matchesQuery && matchesCity && matchesBeds;
      }),
    [beds, city, query]
  );

  return (
    <div className="space-y-6">
      <MotionReveal direction="left">
        <section className="border border-[#d8ddd8] bg-[#fbf8f2]/80 p-6">
          <p className="text-xs uppercase tracking-[0.28em] text-[#8b7f63]">
            Private listings
          </p>
          <h1 className="font-headline mt-3 text-4xl font-bold tracking-[-0.06em] text-[#101616]">
            Verified homes inside your user area
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-[#52605d]">
            This is where signed-in users should review available homes, save
            them, and move deeper into inquiry or booking actions.
          </p>
          <div className="mt-6 grid gap-3 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by property, area, or city"
              className="border border-[#d8ddd8] bg-white/80 px-4 py-3 text-sm text-[#101616] outline-none transition focus:border-[#0f5c50]"
            />
            <select
              value={city}
              onChange={(event) => setCity(event.target.value)}
              className="border border-[#d8ddd8] bg-white/80 px-4 py-3 text-sm text-[#101616] outline-none transition focus:border-[#0f5c50]"
            >
              {cities.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <select
              value={beds}
              onChange={(event) => setBeds(event.target.value)}
              className="border border-[#d8ddd8] bg-white/80 px-4 py-3 text-sm text-[#101616] outline-none transition focus:border-[#0f5c50]"
            >
              {["Any beds", "3", "4", "5"].map((option) => (
                <option key={option} value={option}>
                  {option === "Any beds" ? option : `${option}+ beds`}
                </option>
              ))}
            </select>
          </div>
        </section>
      </MotionReveal>

      <div className="grid gap-5 xl:grid-cols-2">
        {filteredProperties.map((property, index) => (
          <MotionReveal
            key={property.slug}
            direction={index % 2 === 0 ? "left" : "right"}
          >
            <PropertyCard property={property} href={`/user/listings/${property.slug}`} />
          </MotionReveal>
        ))}
      </div>
    </div>
  );
}
