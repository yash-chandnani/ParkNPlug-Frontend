import AuthShell from "@/components/auth/AuthShell";
import ForgotForm from "@/components/auth/ForgotForm";

export const metadata = { title: "Reset password" };

export default function ForgotPage() {
  return (
    <AuthShell crumb="Account / Reset" title="Forgot your password?" lead="Enter your email and we'll send a code to set a new one.">
      <ForgotForm />
    </AuthShell>
  );
}
