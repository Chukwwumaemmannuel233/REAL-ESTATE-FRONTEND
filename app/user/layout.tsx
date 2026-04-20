import type { ReactNode } from "react";
import UserAppShell from "@/components/dashboard/UserAppShell";

export default function Layout({ children }: { children: ReactNode }) {
  return <UserAppShell>{children}</UserAppShell>;
}
