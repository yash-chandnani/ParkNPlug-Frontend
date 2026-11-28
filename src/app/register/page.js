import { Suspense } from "react";
import AuthShell from "@/components/auth/AuthShell";
import RegisterForm from "@/components/auth/RegisterForm";
import TickList from "@/components/ui/TickList";

export const metadata = { title: "Create an account" };

export default function RegisterPage() {
  return (
    <AuthShell
      crumb="Account / Create"
      title="Join ParkNPlug."
      lead="One free account to find spaces, chat with owners and list your own bay."
      aside={<TickList items={["Real people only: every email is verified", "Your phone stays private", "Free to list, no commission"]} />}
    >
      <Suspense>
        <RegisterForm />
      </Suspense>
    </AuthShell>
  );
}
