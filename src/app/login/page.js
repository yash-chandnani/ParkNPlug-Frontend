import { Suspense } from "react";
import AuthShell from "@/components/auth/AuthShell";
import LoginForm from "@/components/auth/LoginForm";
import TickList from "@/components/ui/TickList";

export const metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <AuthShell
      crumb="Account / Sign in"
      title="Welcome back."
      lead="Sign in to chat with owners, save spaces, write reviews and list your own space."
      aside={<TickList items={["Free for everyone", "No commission", "Owners reply directly"]} />}
    >
      <Suspense>
        <LoginForm />
      </Suspense>
    </AuthShell>
  );
}
