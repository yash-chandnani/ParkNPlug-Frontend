"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";
import Field from "@/components/ui/Field";
import FormMessage from "@/components/ui/FormMessage";
import Turnstile, { captchaEnabled } from "./Turnstile";
import { useApp } from "@/context/AppContext";
import { useToast } from "@/context/ToastContext";
import * as api from "@/services/api";

export default function ForgotForm() {
  const router = useRouter();
  const toast = useToast();
  const { setUser } = useApp();
  const [step, setStep] = useState("email");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [captchaToken, setCaptchaToken] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState(null);
  const onToken = useCallback((t) => setCaptchaToken(t), []);

  const sendCode = async (e) => {
    e.preventDefault();
    if (captchaEnabled && !captchaToken) return setMsg({ text: "Complete the check that you're human.", type: "bad" });
    setBusy(true);
    try {
      const r = await api.forgotPassword({ email, captchaToken });
      setMsg({ text: r.message, type: "ok" });
      setStep("reset");
    } catch (err) {
      setMsg({ text: err.message, type: "bad" });
    } finally {
      setBusy(false);
    }
  };

  const reset = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const u = await api.resetPassword({ email, code, password });
      setUser(u);
      toast("Password changed. You're signed in.");
      router.push("/workspace");
    } catch (err) {
      setMsg({ text: err.message, type: "bad" });
    } finally {
      setBusy(false);
    }
  };

  if (step === "email") {
    return (
      <form className="sell-form" noValidate onSubmit={sendCode}>
        <h2>Reset your password</h2>
        <div className="form-grid one-col">
          <Field label="Email">
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
          </Field>
        </div>
        <Turnstile onToken={onToken} />
        <Button type="submit" wide disabled={busy}>
          Send reset code
        </Button>
        <FormMessage message={msg} />
      </form>
    );
  }

  return (
    <form className="sell-form" noValidate onSubmit={reset}>
      <h2>Choose a new password</h2>
      <div className="form-grid one-col">
        <Field label="6-digit code">
          <input inputMode="numeric" maxLength={6} required value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))} placeholder="123456" />
        </Field>
        <Field label="New password">
          <input type="password" autoComplete="new-password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="8+ letters and numbers" />
        </Field>
      </div>
      <Button type="submit" wide disabled={busy}>
        Change password
      </Button>
      <FormMessage message={msg} />
    </form>
  );
}
