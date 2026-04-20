import Link from "next/link";
import AuthShell from "@/components/auth/AuthShell";

export default function Page() {
  return (
    <AuthShell
      eyebrow="Account help"
      title="Need help accessing your account?"
      description="Backend recovery flows are not connected yet, but this page explains what the help link means and where password recovery will live."
      alternateText="Remembered your password?"
      alternateLabel="Back to login"
      alternateHref="/auth/login"
    >
      <div className="space-y-4">
        <div className="rounded-2xl border border-[#d8ddd8] bg-[#fcfaf6] p-5">
          <p className="text-sm leading-7 text-[#52605d]">
            The old &quot;Need help?&quot; label was meant to point to password
            or account support, not to signup. This page is the placeholder
            for that support path.
          </p>
        </div>
        <div className="rounded-2xl border border-[#d8ddd8] bg-[#fcfaf6] p-5">
          <p className="text-sm leading-7 text-[#52605d]">
            When the backend is ready, we can add:
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-[#52605d]">
            <li>Password reset by email</li>
            <li>Account verification flow</li>
            <li>Support request form</li>
          </ul>
        </div>
        <Link
          href="/auth/login"
          className="inline-flex rounded-full bg-[#0f5c50] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0c4c42]"
        >
          Return to login
        </Link>
      </div>
    </AuthShell>
  );
}
