import { Suspense } from "react";
import AdminLoginPage from "@/components/auth/AdminLoginPage";

export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <AdminLoginPage />
    </Suspense>
  );
}