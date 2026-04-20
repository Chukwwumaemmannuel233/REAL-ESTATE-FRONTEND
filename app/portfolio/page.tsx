import MotionReveal from "@/components/home/MotionReveal";
import PublicPageTemplate from "@/components/public/PublicPageTemplate";
import AuthGateLink from "@/components/shared/AuthGateLink";

export default function PortfolioPage() {
  return (
    <PublicPageTemplate
      eyebrow="Portfolio access"
      title="A curated portfolio of luxury homes, editorial campaigns, and private market inventory."
      description="This public page introduces the portfolio, but full access to live inventory, deeper listing details, and private opportunities requires login."
      image="https://lh3.googleusercontent.com/aida-public/AB6AXuDSQToo5z2p4ti5tiQQHwd2PnB1VhIRHz2hMGoWdq9lsgWYxbUQKMV-VM_jpD-_ngfI9EoxdDCPnFYNvnvVQ2wj6dSPK1tDCF7-lqcOYHX9IMT_Ky37Bip0uxnZEi7hGKGIS6ye2VAW4SuslfRaD25vfXp7CAf7Y8qPvYQUt7mVQ0FjxoxiV4deuEpNgb8-vsF07jIaHtqK7vEEqoH7yyh8NUBK_QNiHmz-uVHjL45V5qSaXuLQkM4mr2HtNggzntETCMHt6ol_SSc"
      imageAlt="Luxury villa with an infinity pool"
      cardTitle="Private portfolio preview"
      cardText="Members can unlock active listings, private notes, and contact workflows from their dashboard."
      target="/portfolio"
      primaryLabel="Unlock portfolio access"
    >
      <section className="grid gap-4 sm:gap-5 lg:grid-cols-3">
        {[
          "High-end villas and signature estates",
          "Waterfront compounds and penthouses",
          "Private releases and invitation-only opportunities",
        ].map((item, index) => (
          <MotionReveal
            key={item}
            direction={index % 2 === 0 ? "left" : "right"}
            className="rounded-[1.75rem] border border-[#d8ddd8] bg-[#fbf8f2]/70 p-6 backdrop-blur-sm"
          >
            <p className="text-sm leading-7 text-[#52605d]">{item}</p>
          </MotionReveal>
        ))}
      </section>
      <AuthGateLink
        target="/portfolio"
        className="inline-flex rounded-full bg-[#0f5c50] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0c4c42]"
      >
        Login to view current portfolio
      </AuthGateLink>
    </PublicPageTemplate>
  );
}
