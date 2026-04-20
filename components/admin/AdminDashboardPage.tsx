import MotionReveal from "@/components/home/MotionReveal";
import { properties } from "@/components/listings/listings-data";
import { adminAlerts, adminStats } from "./admin-data";

export default function AdminDashboardPage() {
  const recentProperties = properties.slice(0, 4);

  return (
    <div className="space-y-6">
      <MotionReveal direction="left">
        <section className="border border-[#d7dad9] bg-[#123b35] p-6 text-white sm:p-8">
          <p className="text-xs uppercase tracking-[0.28em] text-[#9fd0c7]">
            Admin dashboard
          </p>
          <h1 className="font-headline mt-3 text-3xl font-bold tracking-[-0.06em] sm:text-4xl">
            Oversee platform health, supply quality, and role activity.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/76">
            This is the command layer for listings, trust workflows, and the
            movement between buyers, realtors, and platform operations.
          </p>
        </section>
      </MotionReveal>

      <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {adminStats.map((item, index) => (
          <MotionReveal
            key={item.label}
            direction={index % 2 === 0 ? "left" : "right"}
            className="border border-[#d7dad9] bg-[#f2f4f3]/88 p-5"
          >
            <p className="text-3xl font-semibold text-[#101616]">{item.value}</p>
            <p className="mt-2 text-sm font-medium text-[#101616]">{item.label}</p>
            <p className="mt-2 text-sm leading-7 text-[#52605d]">{item.detail}</p>
          </MotionReveal>
        ))}
      </section>

      <div className="grid gap-5 xl:grid-cols-[0.92fr_1.08fr]">
        <MotionReveal
          direction="left"
          className="border border-[#d7dad9] bg-[#f2f4f3]/88 p-6"
        >
          <p className="text-xs uppercase tracking-[0.28em] text-[#5c746c]">
            Current watchlist
          </p>
          <h2 className="font-headline mt-3 text-2xl font-bold tracking-[-0.05em] text-[#101616] sm:text-3xl">
            Platform alerts
          </h2>
          <div className="mt-6 grid gap-4">
            {adminAlerts.map((alert) => (
              <div key={alert.title} className="border border-[#d7dad9] bg-white/75 p-4">
                <div className="flex items-center gap-3">
                  <span
                    className={`inline-flex h-3 w-3 ${
                      alert.tone === "priority" ? "bg-[#d97706]" : "bg-[#0f5c50]"
                    }`}
                  />
                  <p className="clamp-1 text-sm font-semibold text-[#101616]">{alert.title}</p>
                </div>
                <p className="clamp-2 mt-3 text-sm leading-7 text-[#52605d]">{alert.detail}</p>
              </div>
            ))}
          </div>
        </MotionReveal>

        <MotionReveal
          direction="right"
          className="border border-[#d7dad9] bg-[#f2f4f3]/88 p-6"
        >
          <p className="text-xs uppercase tracking-[0.28em] text-[#5c746c]">
            Recent inventory
          </p>
          <h2 className="font-headline mt-3 text-2xl font-bold tracking-[-0.05em] text-[#101616] sm:text-3xl">
            Listings needing oversight
          </h2>
          <div className="mt-6 grid gap-4">
            {recentProperties.map((property) => (
              <div
                key={property.slug}
                className="grid gap-3 border border-[#d7dad9] bg-white/75 p-4 sm:grid-cols-[1fr_auto]"
              >
                <div>
                  <p className="clamp-2 text-sm font-semibold text-[#101616]">{property.name}</p>
                  <p className="clamp-1 mt-1 text-sm text-[#52605d]">
                    {property.city}, {property.neighborhood}
                  </p>
                  <p className="clamp-2 mt-3 text-sm leading-7 text-[#52605d]">
                    {property.status} with agent owner {property.agent.name}.
                  </p>
                </div>
                <div className="border border-[#d7dad9] bg-[#f2f4f3] px-3 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#123b35]">
                  {property.reference}
                </div>
              </div>
            ))}
          </div>
        </MotionReveal>
      </div>
    </div>
  );
}
