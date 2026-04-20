"use client";

import { useMemo, useState } from "react";
import MotionReveal from "@/components/home/MotionReveal";
import AgentCard from "./AgentCard";
import { agents, getPropertiesByAgentSlug } from "@/components/listings/listings-data";

export default function AgentDirectoryPage() {
  const [country, setCountry] = useState("All countries");
  const [city, setCity] = useState("All cities");

  const countries = useMemo(
    () => ["All countries", ...Array.from(new Set(agents.map((agent) => agent.country)))],
    []
  );

  const cities = useMemo(() => {
    const visibleAgents =
      country === "All countries"
        ? agents
        : agents.filter((agent) => agent.country === country);

    return ["All cities", ...Array.from(new Set(visibleAgents.map((agent) => agent.city)))];
  }, [country]);

  const filteredAgents = useMemo(
    () =>
      agents.filter((agent) => {
        const countryMatch = country === "All countries" || agent.country === country;
        const cityMatch = city === "All cities" || agent.city === city;
        return countryMatch && cityMatch;
      }),
    [city, country]
  );

  return (
    <main className="bg-[var(--background)] px-4 py-8 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-7xl space-y-8">
        <MotionReveal direction="left">
          <section className="border border-[#d8ddd8] bg-[#123b35] p-6 text-white sm:p-8">
            <p className="text-xs uppercase tracking-[0.28em] text-[#f2df98]">
              Realtor directory
            </p>
            <h1 className="font-headline mt-3 text-3xl font-bold tracking-[-0.06em] sm:text-4xl">
              Discover agents by country and city
            </h1>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-white/76">
              Buyers can browse active realtors, see who owns listings, and move
              into the right advisory relationship faster.
            </p>
          </section>
        </MotionReveal>

        <MotionReveal
          direction="right"
          className="grid gap-4 border border-[#d8ddd8] bg-[#fbf8f2]/82 p-6 md:grid-cols-2"
        >
          <label className="space-y-2">
            <span className="text-sm font-medium text-[#101616]">Country</span>
            <select
              value={country}
              onChange={(event) => {
                setCountry(event.target.value);
                setCity("All cities");
              }}
              className="w-full border border-[#d8ddd8] bg-white/72 px-4 py-3 text-sm text-[#101616] outline-none transition focus:border-[#0f5c50]"
            >
              {countries.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-2">
            <span className="text-sm font-medium text-[#101616]">City</span>
            <select
              value={city}
              onChange={(event) => setCity(event.target.value)}
              className="w-full border border-[#d8ddd8] bg-white/72 px-4 py-3 text-sm text-[#101616] outline-none transition focus:border-[#0f5c50]"
            >
              {cities.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
        </MotionReveal>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredAgents.map((agent, index) => (
            <MotionReveal
              key={agent.slug}
              direction={index % 2 === 0 ? "left" : "right"}
            >
              <AgentCard
                agent={agent}
                propertyCount={getPropertiesByAgentSlug(agent.slug).length}
              />
            </MotionReveal>
          ))}
        </div>
      </div>
    </main>
  );
}
