import Image from "next/image";
import Link from "next/link";
import MotionReveal from "@/components/home/MotionReveal";
import { agents, getPropertiesByAgentSlug } from "@/components/listings/listings-data";

export default function AdminRealtorsPage() {
  return (
    <div className="space-y-6">
      <MotionReveal direction="left">
        <section className="border border-[#d7dad9] bg-[#f2f4f3]/88 p-6">
          <p className="text-xs uppercase tracking-[0.28em] text-[#5c746c]">
            Realtor oversight
          </p>
          <h1 className="font-headline mt-3 text-3xl font-bold tracking-[-0.06em] text-[#101616] sm:text-4xl">
            Track realtor reach, profile quality, and assigned portfolio depth.
          </h1>
        </section>
      </MotionReveal>

      <div className="grid gap-5 xl:grid-cols-2">
        {agents.map((agent, index) => {
          const portfolio = getPropertiesByAgentSlug(agent.slug);

          return (
            <MotionReveal
              key={agent.slug}
              direction={index % 2 === 0 ? "left" : "right"}
              className="border border-[#d7dad9] bg-[#f2f4f3]/88 p-5"
            >
              <div className="grid gap-4 sm:grid-cols-[88px_1fr]">
                <div className="relative h-[88px] w-[88px] overflow-hidden border border-[#d7dad9]">
                  <Image
                    src={agent.image}
                    alt={agent.name}
                    fill
                    sizes="88px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="clamp-2 text-lg font-semibold text-[#101616]">{agent.name}</p>
                    <span className="border border-[#d7dad9] bg-white/78 px-2 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#123b35]">
                      {portfolio.length} listings
                    </span>
                  </div>
                  <p className="clamp-2 mt-1 text-sm text-[#52605d]">
                    {agent.title} at {agent.agency}
                  </p>
                  <p className="clamp-3 mt-3 text-sm leading-7 text-[#52605d]">{agent.bio}</p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {agent.specialties.map((specialty) => (
                  <span
                    key={specialty}
                    className="border border-[#d7dad9] bg-white/78 px-3 py-1 text-xs text-[#52605d]"
                  >
                    {specialty}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href={`/agents/${agent.slug}`}
                  className="bg-[#123b35] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#0d2e2a]"
                >
                  View public profile
                </Link>
                <Link
                  href={`/admin/realtors/${agent.slug}`}
                  className="border border-[#d7dad9] bg-white/78 px-4 py-3 text-sm font-medium text-[#101616] transition hover:bg-white"
                >
                  Review profile
                </Link>
              </div>
            </MotionReveal>
          );
        })}
      </div>
    </div>
  );
}
