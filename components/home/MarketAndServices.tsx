"use client";

import Image from "next/image";
import MotionReveal from "./MotionReveal";
import { markets, services } from "./home-data";

export default function MarketAndServices() {
  return (
    <section className="px-4 pb-18 sm:px-6 sm:pb-24">
      <div className="mx-auto grid max-w-7xl gap-4 sm:gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div
          id="markets"
          className="rounded-[2rem] border border-[#d8ddd8] bg-[#f3efe7]/70 p-5 backdrop-blur-sm sm:p-7 md:p-8"
        >
          <MotionReveal direction="left">
            <p className="text-xs font-medium uppercase tracking-[0.28em] text-[#8b7f63] sm:text-sm">
              Market pulse
            </p>
            <h2 className="font-headline mt-3 text-3xl font-bold tracking-[-0.05em] text-[#101616] sm:text-4xl">
              Destination markets with real momentum.
            </h2>
          </MotionReveal>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {markets.map((market, index) => (
              <MotionReveal
                key={market.city}
                direction={index % 2 === 0 ? "left" : "right"}
                delay={index * 0.08}
                className="overflow-hidden rounded-[1.5rem] border border-[#d8ddd8] bg-[#fbf8f2]/70 backdrop-blur-sm"
              >
                <div className="relative h-44 sm:h-52">
                  <Image
                    src={market.image}
                    alt={market.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-headline text-xl font-bold tracking-[-0.04em] text-[#101616] sm:text-2xl">
                    {market.city}
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-[#5d6664] sm:text-sm">
                    {market.insight}
                  </p>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>

        <div
          id="services"
          className="rounded-[2rem] border border-white/15 bg-[#0f1715] p-5 text-white sm:p-7 md:p-8"
        >
          <MotionReveal direction="right">
            <p className="text-xs font-medium uppercase tracking-[0.28em] text-[#e1c56c] sm:text-sm">
              Concierge service
            </p>
            <h2 className="font-headline mt-3 text-3xl font-bold tracking-[-0.05em] sm:text-4xl">
              Representation that looks polished and performs.
            </h2>
          </MotionReveal>

          <div className="mt-8 space-y-4">
            {services.map((service, index) => (
              <MotionReveal
                key={service.title}
                direction="right"
                delay={0.1 + index * 0.08}
                className="rounded-[1.5rem] border border-white/15 bg-white/4 p-5"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#d4af37]/40 bg-[#d4af37] text-[#0f1715]">
                    <span className="material-symbols-outlined">
                      {service.icon}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-headline text-xl font-bold tracking-[-0.04em] sm:text-2xl">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-xs leading-6 text-white/68 sm:text-sm">
                      {service.copy}
                    </p>
                  </div>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
