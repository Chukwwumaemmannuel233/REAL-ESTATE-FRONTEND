import MotionReveal from "@/components/home/MotionReveal";
import { adminSettingsGroups } from "./admin-data";

export default function AdminSettingsPage() {
  return (
    <div className="space-y-6">
      <MotionReveal direction="left">
        <section className="border border-[#d7dad9] bg-[#123b35] p-6 text-white sm:p-8">
          <p className="text-xs uppercase tracking-[0.28em] text-[#9fd0c7]">
            Platform settings
          </p>
          <h1 className="font-headline mt-3 text-3xl font-bold tracking-[-0.06em] sm:text-4xl">
            Prepare the operational controls that backend wiring will later power.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/76">
            These are the product-control surfaces we will connect once auth,
            property, messaging, and AI services move into backend work.
          </p>
        </section>
      </MotionReveal>

      <div className="grid gap-5 xl:grid-cols-3">
        {adminSettingsGroups.map((group, index) => (
          <MotionReveal
            key={group.title}
            direction={index % 2 === 0 ? "left" : "right"}
            className="border border-[#d7dad9] bg-[#f2f4f3]/88 p-5"
          >
            <p className="font-headline text-xl font-bold tracking-[-0.04em] text-[#101616]">
              {group.title}
            </p>
            <div className="mt-5 grid gap-3">
              {group.items.map((item) => (
                <div
                  key={item}
                  className="border border-[#d7dad9] bg-white/78 p-4 text-sm leading-7 text-[#52605d]"
                >
                  {item}
                </div>
              ))}
            </div>
          </MotionReveal>
        ))}
      </div>
    </div>
  );
}
