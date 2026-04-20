import Image from "next/image";
import Link from "next/link";
import type { PropertyAgent } from "@/components/listings/listings-data";

type AgentCardProps = {
  agent: PropertyAgent;
  propertyCount?: number;
};

export default function AgentCard({ agent, propertyCount }: AgentCardProps) {
  return (
    <Link
      href={`/agents/${agent.slug}`}
      className="overflow-hidden border border-[#d8ddd8] bg-[#fbf8f2]/82 transition hover:-translate-y-0.5 hover:border-[#0f5c50]"
    >
      <div className="relative h-64">
        <Image
          src={agent.image}
          alt={agent.name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover"
        />
      </div>
      <div className="space-y-3 p-5">
        <div>
          <p className="text-lg font-semibold text-[#101616]">{agent.name}</p>
          <p className="mt-1 text-sm text-[#52605d]">{agent.title}</p>
          <p className="text-xs uppercase tracking-[0.2em] text-[#8b7f63]">
            {agent.agency}
          </p>
        </div>
        <p className="text-sm leading-7 text-[#52605d]">
          {agent.city}, {agent.country}
        </p>
        {propertyCount !== undefined ? (
          <div className="border border-[#d8ddd8] bg-white/68 px-3 py-2 text-xs uppercase tracking-[0.18em] text-[#0f5c50]">
            {propertyCount} active properties
          </div>
        ) : null}
      </div>
    </Link>
  );
}
