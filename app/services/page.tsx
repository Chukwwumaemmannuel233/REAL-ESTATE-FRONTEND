import MotionReveal from "@/components/home/MotionReveal";
import PublicPageTemplate from "@/components/public/PublicPageTemplate";
import AuthGateLink from "@/components/shared/AuthGateLink";

export default function ServicesPage() {
  return (
    <PublicPageTemplate
      eyebrow="Service overview"
      title="Private touring, acquisition strategy, and seller positioning built around premium real estate."
      description="The public site shows the service categories. Client-specific requests, private consultation, and saved conversations continue inside the gated area."
      image="https://lh3.googleusercontent.com/aida-public/AB6AXuCXqW_e3FlgSm_L46rKQGePCEhKJtZ2AWSKwyp3ORS5yLcXs_wNpa9eBQqilHcwUdmpaRW3DvYQLUl4PN5fEwNnYLrFJChT1T4scCfdG6b6mUidsepiQEfcSVtPoNwhtCnVgeriNYiUSkQ_bmoicdIpUxD_No0R0eIglDVr1WCFnmkSloi0h-amZbAtZBKV_2o5x8MVSOeE4uN2DYosyFBtpYGFHmtMPQ3sVVhvPagR_2uuvTCL4FRifHC7j_j9Xdz69YPAtq9cEfc"
      imageAlt="Contemporary coastal mansion with sea views"
      cardTitle="Request-based access"
      cardText="Members can request consultations, save service conversations, and manage inquiry history."
      target="/services"
      primaryLabel="Login to continue"
    >
      <section className="grid gap-4 sm:gap-5 lg:grid-cols-2">
        <MotionReveal
          direction="left"
          className="rounded-[1.75rem] border border-[#d8ddd8] bg-[#fbf8f2]/70 p-6 backdrop-blur-sm"
        >
          <p className="font-headline text-2xl font-bold tracking-[-0.04em] text-[#101616]">
            For buyers
          </p>
          <div className="mt-4 space-y-3 text-sm leading-7 text-[#52605d]">
            <p>Acquisition strategy for premium homes</p>
            <p>Private touring coordination and shortlisting</p>
            <p>Saved inquiries and personalized property matching</p>
          </div>
        </MotionReveal>

        <MotionReveal
          direction="right"
          className="rounded-[1.75rem] border border-[#d8ddd8] bg-[#fbf8f2]/70 p-6 backdrop-blur-sm"
        >
          <p className="font-headline text-2xl font-bold tracking-[-0.04em] text-[#101616]">
            For realtors
          </p>
          <div className="mt-4 space-y-3 text-sm leading-7 text-[#52605d]">
            <p>Listing presentation and editorial positioning</p>
            <p>Client-ready property marketing support</p>
            <p>Structured inquiry management and portfolio access</p>
          </div>
        </MotionReveal>
      </section>

      <section className="grid gap-4 sm:gap-5 lg:grid-cols-3">
        {[
          "Buyer advisory",
          "Realtor support",
          "Seller positioning",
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
        target="/services"
        className="inline-flex rounded-full bg-[#0f5c50] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0c4c42]"
      >
        Login to request a service
      </AuthGateLink>
    </PublicPageTemplate>
  );
}
