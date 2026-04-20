import Link from "next/link";

type AuthGateLinkProps = {
  target: string;
  children: React.ReactNode;
  className?: string;
};

export default function AuthGateLink({
  target,
  children,
  className,
}: AuthGateLinkProps) {
  const href = `/auth/login?next=${encodeURIComponent(target)}`;

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
