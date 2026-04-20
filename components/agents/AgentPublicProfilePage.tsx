import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import MotionReveal from "@/components/home/MotionReveal";
import AgentCard from "./AgentCard";
import {
  agents,
  getAgentBySlug,
  getPropertiesByAgentSlug,
} from "@/components/listings/listings-data";

type AgentPublicProfilePageProps = {
  slug: string;
};

export default function AgentPublicProfilePage({
  slug,
}: AgentPublicProfilePageProps) {
  const agent = getAgentBySlug(slug);

  if (!agent) {
    notFound();
  }

  const properties = getPropertiesByAgentSlug(agent.slug);
  const relatedAgents = agents.filter((item) => item.slug !== agent.slug).slice(0, 3);

  return (
    <main className="bg-[var(--background)] px-4 py-8 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-7xl space-y-8">
        <MotionReveal direction="left">
          <section className="grid gap-5 border border-[#d8ddd8] bg-[#123b35] p-6 text-white sm:p-8 lg:grid-cols-[0.92fr_1.08fr]">
            <div className="relative min-h-72 overflow-hidden border border-white/16">
              <Image
                src={agent.image}
                alt={agent.name}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-[#f2df98]">
                Public agent dashboard
              </p>
              <h1 className="clamp-2 font-headline mt-3 text-3xl font-bold tracking-[-0.06em] sm:text-4xl">
                {agent.name}
              </h1>
              <p className="clamp-2 mt-2 text-sm text-white/76">
                {agent.title} at {agent.agency}
              </p>
              <p className="clamp-3 mt-4 max-w-2xl text-sm leading-7 text-white/76">
                {agent.bio}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                <span className="border border-white/18 bg-white/8 px-3 py-2 text-xs uppercase tracking-[0.18em] text-white/82">
                  {agent.city}
                </span>
                <span className="border border-white/18 bg-white/8 px-3 py-2 text-xs uppercase tracking-[0.18em] text-white/82">
                  {agent.country}
                </span>
              </div>
            </div>
          </section>
        </MotionReveal>

        <div className="grid gap-5 lg:grid-cols-[0.92fr_1.08fr]">
          <MotionReveal
            direction="left"
            className="border border-[#d8ddd8] bg-[#fbf8f2]/82 p-6"
          >
            <p className="text-xs uppercase tracking-[0.28em] text-[#8b7f63]">
              Specialties
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              {agent.specialties.map((specialty) => (
                <span
                  key={specialty}
                  className="border border-[#d8ddd8] bg-white/70 px-4 py-2 text-sm text-[#101616]"
                >
                  {specialty}
                </span>
              ))}
            </div>
          </MotionReveal>

          <MotionReveal
            direction="right"
            className="border border-[#d8ddd8] bg-[#fbf8f2]/82 p-6"
          >
            <p className="text-xs uppercase tracking-[0.28em] text-[#8b7f63]">
              Current portfolio
            </p>
            <p className="mt-3 text-sm leading-7 text-[#52605d]">
              Buyers can see every active property currently assigned to this agent.
            </p>
            <div className="mt-5 grid gap-4">
              {properties.map((property) => (
                <Link
                  key={property.slug}
                  href={`/user/listings/${property.slug}`}
                  className="grid gap-4 border border-[#d8ddd8] bg-white/65 p-4 transition hover:-translate-y-0.5 hover:border-[#0f5c50] sm:grid-cols-[180px_1fr]"
                >
                  <div className="relative min-h-44 overflow-hidden border border-[#d8ddd8]">
                    <Image
                      src={property.image}
                      alt={property.name}
                      fill
                      sizes="(max-width: 640px) 100vw, 180px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="clamp-2 text-lg font-semibold text-[#101616]">
                      {property.name}
                    </p>
                    <p className="clamp-1 mt-1 text-sm text-[#52605d]">
                      {property.neighborhood}, {property.city}
                    </p>
                    <p className="clamp-3 mt-3 text-sm leading-7 text-[#52605d]">
                      {property.summary}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </MotionReveal>
        </div>

        <MotionReveal direction="left">
          <section className="border border-[#d8ddd8] bg-[#fbf8f2]/82 p-6">
            <p className="text-xs uppercase tracking-[0.28em] text-[#8b7f63]">
              Other realtors
            </p>
            <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {relatedAgents.map((item) => (
                <AgentCard key={item.slug} agent={item} />
              ))}
            </div>
          </section>
        </MotionReveal>
      </div>
    </main>
  );
}
