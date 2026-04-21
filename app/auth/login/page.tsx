import { Suspense } from "react";
import LoginContent from "@/components/auth/LoginPage";

export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <LoginContent />
    </Suspense>
  );
}