"use client";

import Image from "next/image";
import MotionReveal from "./MotionReveal";
import { featuredProperties } from "./home-data";

export default function FeaturedProperties() {
  return (
    <section id="featured" className="px-4 py-18 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <MotionReveal
          direction="left"
          className="mb-8 flex flex-col gap-4 md:mb-10 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.28em] text-[#8b7f63] sm:text-sm">
              Featured residences
            </p>
            <h2 className="font-headline mt-3 text-3xl font-bold tracking-[-0.05em] text-[#101616] sm:text-4xl md:text-5xl">
              Homes selected for architecture, privacy, and staying power.
            </h2>
          </div>
          <p className="max-w-md text-xs leading-7 text-[#5f6766] sm:text-sm">
            Every listing is presented with a stronger point of view, better
            storytelling, and the data serious buyers actually care about.
          </p>
        </MotionReveal>

        <div className="grid gap-4 sm:gap-5 lg:grid-cols-[1.25fr_0.75fr]">
          <MotionReveal
            direction="left"
            className="relative overflow-hidden rounded-[2rem] border border-[#cfd6d0] bg-[#111917]"
          >
            <div className="relative min-h-[24rem] sm:min-h-[34rem]">
              <Image
                src={featuredProperties[0].image}
                alt={featuredProperties[0].alt}
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.08),rgba(0,0,0,0.72))]" />
              <div className="absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-6">
                <div className="rounded-[1.5rem] border border-white/20 bg-black/18 p-4 backdrop-blur-md sm:p-6">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-[0.24em] text-[#e1c56c] sm:text-sm">
                        Premier collection
                      </p>
                      <h3 className="font-headline mt-2 text-2xl font-bold tracking-[-0.05em] text-white sm:text-3xl">
                        {featuredProperties[0].title}
                      </h3>
                      <p className="mt-2 text-sm text-white/65">
                        {featuredProperties[0].location}
                      </p>
                    </div>
                    <p className="font-headline text-2xl font-bold tracking-[-0.05em] text-white sm:text-3xl">
                      {featuredProperties[0].price}
                    </p>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2 sm:gap-3">
                    {featuredProperties[0].details.map((detail) => (
                      <span
                        key={detail}
                        className="rounded-full border border-white/20 bg-white/8 px-4 py-2 text-xs text-white/82 sm:text-sm"
                      >
                        {detail}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </MotionReveal>

          <div className="grid gap-4 sm:gap-5">
            {featuredProperties.slice(1).map((property, index) => (
              <MotionReveal
                key={property.title}
                direction="right"
                delay={0.1 + index * 0.08}
                className="overflow-hidden rounded-[2rem] border border-[#cfd6d0] bg-[#f4efe7]/55 shadow-[0_24px_80px_rgba(16,22,22,0.06)] backdrop-blur-sm"
              >
                <div className="relative h-48 sm:h-60">
                  <Image
                    src={property.image}
                    alt={property.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 30vw"
                    className="object-cover"
                  />
                </div>
                <div className="space-y-4 p-5 sm:p-6">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="font-headline text-xl font-bold tracking-[-0.05em] text-[#101616] sm:text-2xl">
                        {property.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#66706e] sm:text-sm">
                        {property.location}
                      </p>
                    </div>
                    <p className="font-headline text-xl font-bold tracking-[-0.05em] text-[#0f5c50] sm:text-2xl">
                      {property.price}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {property.details.map((detail) => (
                      <span
                        key={detail}
                        className="rounded-full border border-[#d8ddd8] bg-transparent px-3 py-2 text-xs text-[#52605d] sm:text-sm"
                      >
                        {detail}
                      </span>
                    ))}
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
