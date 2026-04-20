import MotionReveal from "@/components/home/MotionReveal";
import PublicPageTemplate from "@/components/public/PublicPageTemplate";
import AuthGateLink from "@/components/shared/AuthGateLink";

export default function BookCallPage() {
  return (
    <PublicPageTemplate
      eyebrow="Consultation"
      title="Start with a private call before unlocking the full client experience."
      description="We can make the booking flow public later, but for now we route consultations through login so users can manage requests from their private dashboard."
      image="https://lh3.googleusercontent.com/aida-public/AB6AXuD7kXcLGYFtzAfjSisEPd1rxbC4p8HSCdWBlICYdQnm32OLG5YNVc1c8qQi5BqbfDtrmugi5wcLDqn8uPIEftLSW0tt5J09jNq7ZXdY5rvNXn0UqHePEWYViIEB6oS_ynpBo0s7AsYm88aF5kohtFPCDoaFd8nyK24HeSpkoxr4iU1xkwG3n-91wfvwAMxNdtsUpojhav_RdeqZZN5hnfMrTkScs9tX3wI-uP65hG4jGJpeA2q8OqFZv0xpqa2tKLl8447_L_OYAos"
      imageAlt="Luxury mountain retreat"
      cardTitle="Protected consultation flow"
      cardText="Users will later be able to schedule, reschedule, and track their sessions from inside the platform."
      target="/book-call"
      primaryLabel="Login to book a call"
    >
      <section className="grid gap-4 sm:gap-5 lg:grid-cols-2">
        <MotionReveal
          direction="left"
          className="rounded-[1.75rem] border border-[#d8ddd8] bg-[#fbf8f2]/70 p-6 backdrop-blur-sm"
        >
          <p className="text-sm leading-7 text-[#52605d]">
            Booking is intentionally gated for now so client requests stay tied
            to an account and can be tracked later when the backend is ready.
          </p>
        </MotionReveal>
        <MotionReveal
          direction="right"
          className="rounded-[1.75rem] border border-[#d8ddd8] bg-[#fbf8f2]/70 p-6 backdrop-blur-sm"
        >
          <p className="text-sm leading-7 text-[#52605d]">
            The next stage can add calendars, preferred times, assigned
            realtors, and dashboard-based call management.
          </p>
        </MotionReveal>
      </section>
      <AuthGateLink
        target="/book-call"
        className="inline-flex rounded-full bg-[#0f5c50] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0c4c42]"
      >
        Continue to login
      </AuthGateLink>
    </PublicPageTemplate>
  );
}
