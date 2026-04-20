import MotionReveal from "@/components/home/MotionReveal";
import { adminUsers } from "./admin-data";

export default function AdminUsersPage() {
  return (
    <div className="space-y-6">
      <MotionReveal direction="left">
        <section className="border border-[#d7dad9] bg-[#f2f4f3]/88 p-6">
          <p className="text-xs uppercase tracking-[0.28em] text-[#5c746c]">
            User management
          </p>
          <h1 className="font-headline mt-3 text-3xl font-bold tracking-[-0.06em] text-[#101616] sm:text-4xl">
            Buyer records, onboarding state, and access level live here.
          </h1>
        </section>
      </MotionReveal>

      <div className="overflow-hidden border border-[#d7dad9] bg-[#f2f4f3]/88">
        <div className="hidden grid-cols-[1.25fr_1.1fr_0.8fr_0.8fr_0.9fr_1fr] gap-4 border-b border-[#d7dad9] px-5 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#5c746c] md:grid">
          <span>Name</span>
          <span>Email</span>
          <span>Role</span>
          <span>City</span>
          <span>Status</span>
          <span>Access</span>
        </div>
        <div className="divide-y divide-[#d7dad9]">
          {adminUsers.map((user, index) => (
            <MotionReveal
              key={user.email}
              direction={index % 2 === 0 ? "left" : "right"}
              className="px-5 py-5"
            >
              <div className="grid gap-3 md:grid-cols-[1.25fr_1.1fr_0.8fr_0.8fr_0.9fr_1fr] md:items-center">
                <div>
                  <p className="text-sm font-semibold text-[#101616]">{user.name}</p>
                  <p className="mt-1 text-sm text-[#52605d] md:hidden">{user.email}</p>
                </div>
                <p className="hidden text-sm text-[#52605d] md:block">{user.email}</p>
                <p className="text-sm text-[#52605d]">{user.role}</p>
                <p className="text-sm text-[#52605d]">{user.city}</p>
                <p className="text-sm text-[#52605d]">{user.status}</p>
                <p className="text-sm text-[#52605d]">{user.access}</p>
              </div>
            </MotionReveal>
          ))}
        </div>
      </div>
    </div>
  );
}
