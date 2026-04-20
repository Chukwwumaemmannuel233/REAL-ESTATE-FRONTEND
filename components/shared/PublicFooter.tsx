import Link from "next/link";

export default function PublicFooter() {
  return (
    <footer className="flex flex-col gap-4 rounded-[1.75rem] border border-[#d8ddd8] bg-[#fbf8f2]/65 px-6 py-5 text-xs text-[#60706b] backdrop-blur-sm sm:text-sm md:flex-row md:items-center md:justify-between">
      <div>
        <p className="font-headline text-lg font-bold tracking-[-0.04em] text-[#101616] sm:text-xl">
          Meridian Estates
        </p>
        <p className="mt-1">Modern brokerage for design-led living.</p>
      </div>
      <div className="flex flex-wrap gap-5">
        <Link href="/listings" className="transition hover:text-[#101616]">
          Listings
        </Link>
        <Link href="/portfolio" className="transition hover:text-[#101616]">
          Portfolio
        </Link>
        <Link href="/markets" className="transition hover:text-[#101616]">
          Markets
        </Link>
        <Link href="/services" className="transition hover:text-[#101616]">
          Services
        </Link>
        <Link href="/auth/login" className="transition hover:text-[#101616]">
          Login
        </Link>
      </div>
    </footer>
  );
}
