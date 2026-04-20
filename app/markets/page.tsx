import MotionReveal from "@/components/home/MotionReveal";
import PublicPageTemplate from "@/components/public/PublicPageTemplate";
import AuthGateLink from "@/components/shared/AuthGateLink";

export default function MarketsPage() {
  return (
    <PublicPageTemplate
      eyebrow="Market intelligence"
      title="Premium market snapshots designed to support confident buying and selling decisions."
      description="We surface demand signals, pricing momentum, and destination-market insights. Detailed reports and gated analysis open after login."
      image="https://lh3.googleusercontent.com/aida-public/AB6AXuAEi8NagCYTA8RmUCVkz8d8A0MhimUoxjGTShVH-hXOd--jTnQZzzJvi5sbNslOHTit8wu2Lk0I7zUzrpFm1mYg_qSx_JDN81GXyMq0KPsphtZMzUA-_6mIQxkMwfnwP740B3ORki0irDpJ3wtjlDK4WuFSCCbTr27tJ9LbhKfh7OL3YZ4_Ov1stPIfutilL2g0n_HClfhgHZe_YzLpQRP8Ci7HQeYVHZB1CCQJqbZbk7EKRFjg2J3DCnGhyYRc1TbGDgsJTJM5JdY"
      imageAlt="New York City skyline"
      cardTitle="Members-only reports"
      cardText="Logged-in clients can review deeper market notes, property trends, and saved opportunities."
      target="/markets"
      primaryLabel="Login for market access"
    >
      <section className="grid gap-4 sm:gap-5 lg:grid-cols-3">
        {[
          {
            title: "Los Angeles luxury demand",
            text: "Active demand remains strongest for design-led compounds and privacy-first estates.",
          },
          {
            title: "New York penthouse movement",
            text: "Skyline-facing premium inventory continues to attract buyers looking for long-term prestige assets.",
          },
          {
            title: "Miami waterfront absorption",
            text: "Waterfront properties still convert faster than broader luxury inventory in the region.",
          },
        ].map((item, index) => (
          <MotionReveal
            key={item.title}
            direction={index % 2 === 0 ? "left" : "right"}
            className="rounded-[1.75rem] border border-[#d8ddd8] bg-[#fbf8f2]/70 p-6 backdrop-blur-sm"
          >
            <p className="font-headline text-2xl font-bold tracking-[-0.04em] text-[#101616]">
              {item.title}
            </p>
            <p className="mt-3 text-sm leading-7 text-[#52605d]">{item.text}</p>
          </MotionReveal>
        ))}
      </section>

      <section className="grid gap-4 sm:gap-5 lg:grid-cols-2">
        <MotionReveal
          direction="left"
          className="rounded-[1.75rem] border border-[#d8ddd8] bg-[#fbf8f2]/70 p-6 backdrop-blur-sm"
        >
          <p className="font-headline text-2xl font-bold tracking-[-0.04em] text-[#101616]">
            Sample market products
          </p>
          <div className="mt-4 space-y-3 text-sm leading-7 text-[#52605d]">
            <p>Luxury market brief</p>
            <p>Destination pricing snapshot</p>
            <p>High-demand neighborhood report</p>
          </div>
        </MotionReveal>

        <MotionReveal
          direction="right"
          className="rounded-[1.75rem] border border-[#d8ddd8] bg-[#fbf8f2]/70 p-6 backdrop-blur-sm"
        >
          <p className="font-headline text-2xl font-bold tracking-[-0.04em] text-[#101616]">
            Access after login
          </p>
          <p className="mt-4 text-sm leading-7 text-[#52605d]">
            Logged-in users will later be able to unlock richer reports, save
            market views, and connect directly with a realtor from inside the
            platform.
          </p>
        </MotionReveal>
      </section>

      <section className="grid gap-4 sm:gap-5 lg:grid-cols-[1.05fr_0.95fr]">
        <MotionReveal
          direction="left"
          className="rounded-[1.75rem] border border-[#d8ddd8] bg-[#fbf8f2]/70 p-6 backdrop-blur-sm"
        >
          <p className="font-headline text-2xl font-bold tracking-[-0.04em] text-[#101616]">
            Market products
          </p>
          <div className="mt-5 grid gap-3">
            {[
              {
                title: "City demand monitor",
                text: "Weekly read on buyer movement, pricing confidence, and active luxury demand.",
              },
              {
                title: "Developer intelligence pack",
                text: "A sharper snapshot for teams positioning premium projects or investor inventory.",
              },
              {
                title: "Neighborhood opportunity brief",
                text: "A concise report for clients comparing prestige zones before they commit.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-[1.25rem] border border-[#d8ddd8] bg-white/45 p-4"
              >
                <p className="text-sm font-semibold text-[#101616]">{item.title}</p>
                <p className="mt-1 text-sm leading-7 text-[#52605d]">{item.text}</p>
              </div>
            ))}
          </div>
        </MotionReveal>

        <MotionReveal
          direction="right"
          className="rounded-[1.75rem] border border-[#d8ddd8] bg-[#fbf8f2]/70 p-6 backdrop-blur-sm"
        >
          <p className="font-headline text-2xl font-bold tracking-[-0.04em] text-[#101616]">
            Featured sample listings
          </p>
          <div className="mt-5 space-y-3">
            {[
              {
                name: "Azure Crest Villa",
                meta: "Ikoyi waterfront",
                price: "$4.8M",
              },
              {
                name: "Skyline Reserve",
                meta: "Miami Beach penthouse",
                price: "$6.2M",
              },
              {
                name: "Glassline Manor",
                meta: "Beverly Hills estate",
                price: "$9.1M",
              },
            ].map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between gap-4 rounded-[1.25rem] border border-[#d8ddd8] bg-white/45 p-4"
              >
                <div>
                  <p className="text-sm font-semibold text-[#101616]">{item.name}</p>
                  <p className="text-sm text-[#52605d]">{item.meta}</p>
                </div>
                <p className="text-sm font-semibold text-[#0f5c50]">{item.price}</p>
              </div>
            ))}
          </div>
        </MotionReveal>
      </section>

      <AuthGateLink
        target="/markets"
        className="inline-flex rounded-full bg-[#0f5c50] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0c4c42]"
      >
        Continue to login
      </AuthGateLink>
    </PublicPageTemplate>
  );
}
