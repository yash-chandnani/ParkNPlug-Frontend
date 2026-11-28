import { Suspense } from "react";
import AuthShell from "@/components/auth/AuthShell";
import VerifyForm from "@/components/auth/VerifyForm";

export const metadata = { title: "Verify your email" };

export default function VerifyPage() {
  return (
    <AuthShell
      crumb="Account / Verify"
      title="Check your inbox."
      lead="We sent a 6-digit code to your email. It expires in 10 minutes."
    >
      <Suspense>
        <VerifyForm />
      </Suspense>
    </AuthShell>
  );
}
