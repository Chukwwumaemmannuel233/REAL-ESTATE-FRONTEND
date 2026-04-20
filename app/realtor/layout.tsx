import type { ReactNode } from "react";
import RealtorAppShell from "@/components/realtor/RealtorAppShell";

export default function Layout({ children }: { children: ReactNode }) {
  return <RealtorAppShell>{children}</RealtorAppShell>;
}
