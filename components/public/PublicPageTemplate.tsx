import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import MotionReveal from "@/components/home/MotionReveal";
import AuthGateLink from "@/components/shared/AuthGateLink";
import PublicFooter from "@/components/shared/PublicFooter";
import PublicHeader from "@/components/shared/PublicHeader";

type PublicPageTemplateProps = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  cardTitle: string;
  cardText: string;
  target: string;
  primaryLabel: string;
  children: ReactNode;
};

export default function PublicPageTemplate({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  cardTitle,
  cardText,
  target,
  primaryLabel,
  children,
}: PublicPageTemplateProps) {
  return (
    <main className="overflow-x-hidden bg-[var(--background)] text-[var(--foreground)]">
      <section className="px-4 pt-4 sm:px-6 sm:pt-6">
        <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/15 bg-[#0b1513] p-3 shadow-[0_40px_120px_rgba(0,0,0,0.28)] sm:p-4 md:p-6">
          <PublicHeader theme="dark" />

          <div className="mt-4 grid gap-4 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6">
            <MotionReveal
              direction="left"
              className="rounded-[1.75rem] border border-white/15 bg-[linear-gradient(180deg,rgba(255,255,255,0.07),rgba(255,255,255,0.02))] p-5 sm:p-7 md:p-9"
            >
              <div className="space-y-5">
                <p className="text-xs font-medium uppercase tracking-[0.28em] text-[#f2df98] sm:text-sm">
                  {eyebrow}
                </p>
                <h1 className="font-headline max-w-2xl text-3xl font-extrabold leading-[0.95] tracking-[-0.06em] text-white sm:text-5xl md:text-6xl">
                  {title}
                </h1>
                <p className="max-w-xl text-sm leading-7 text-white/68 md:text-base">
                  {description}
                </p>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <AuthGateLink
                  target={target}
                  className="rounded-2xl bg-[#d4af37] px-6 py-4 text-sm font-semibold text-[#0b1513] shadow-[0_20px_40px_rgba(212,175,55,0.25)] transition hover:-translate-y-0.5"
                >
                  {primaryLabel}
                </AuthGateLink>
                <LinkBlock href="/auth/signup" label="Create an account" />
              </div>
            </MotionReveal>

            <MotionReveal
              direction="right"
              className="relative min-h-[22rem] overflow-hidden rounded-[1.75rem] border border-white/15 sm:min-h-[28rem] lg:min-h-[32rem]"
            >
              <Image
                src={image}
                alt={imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.08),rgba(0,0,0,0.72))]" />
              <div className="absolute inset-x-4 bottom-4 rounded-[1.25rem] border border-white/20 bg-black/18 p-4 backdrop-blur-md sm:inset-x-6 sm:bottom-6 sm:p-6">
                <p className="font-headline text-2xl font-bold tracking-[-0.05em] text-white">
                  {cardTitle}
                </p>
                <p className="mt-2 text-sm leading-7 text-white/72">
                  {cardText}
                </p>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      <section className="px-4 py-18 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-7xl space-y-8">{children}</div>
      </section>

      <section className="px-4 pb-12 sm:px-6 sm:pb-16">
        <div className="mx-auto max-w-7xl">
          <PublicFooter />
        </div>
      </section>
    </main>
  );
}

function LinkBlock({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="rounded-2xl border border-white/20 px-6 py-4 text-sm font-semibold text-white/92 transition hover:bg-white/10"
    >
      {label}
    </Link>
  );
}
