"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import Button from "@/components/ui/Button";
import Field from "@/components/ui/Field";
import FormMessage from "@/components/ui/FormMessage";
import Turnstile, { captchaEnabled } from "./Turnstile";
import { useApp } from "@/context/AppContext";
import { useToast } from "@/context/ToastContext";
import { safeNext } from "@/lib/safeNext";
import * as api from "@/services/api";

export default function LoginForm() {
  const params = useSearchParams();
  const router = useRouter();
  const toast = useToast();
  const { setUser } = useApp();
  const next = safeNext(params.get("next"));
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [captchaToken, setCaptchaToken] = useState("");
  const [captchaReset, setCaptchaReset] = useState(0);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState(
    params.get("denied") ? { text: "Sign in with an admin account to open the admin panel.", type: "bad" } : null
  );
  const onToken = useCallback((t) => setCaptchaToken(t), []);

  const submit = async (e) => {
    e.preventDefault();
    if (captchaEnabled && !captchaToken) return setMsg({ text: "Complete the check that you're human.", type: "bad" });
    setBusy(true);
    setMsg(null);
    try {
      const user = await api.login({ email, password, captchaToken });
      setUser(user);
      if (!user.verified) {
        await api.resendCode(user.email).catch(() => {});
        router.push(`/verify?email=${encodeURIComponent(user.email)}&next=${encodeURIComponent(next)}`);
        return;
      }
      toast(`Signed in as ${user.name}.`);
      router.push(user.role === "admin" && next === "/" ? "/admin" : next);
      router.refresh();
    } catch (err) {
      setMsg({ text: err.message, type: "bad" });
      setCaptchaReset((n) => n + 1);
      setCaptchaToken("");
    } finally {
      setBusy(false);
    }
  };

  return (
    <form className="sell-form" noValidate onSubmit={submit}>
      <h2>Sign in</h2>
      <div className="form-grid one-col">
        <Field label="Email">
          <input type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
        </Field>
        <Field label="Password">
          <input type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Your password" />
        </Field>
      </div>
      <Turnstile onToken={onToken} resetKey={captchaReset} />
      <Button type="submit" wide disabled={busy}>
        {busy ? "Signing in…" : "Sign in"}
      </Button>
      <FormMessage message={msg} />
      <p className="auth-links">
        <Link href="/forgot-password">Forgot password?</Link>
        <Link href={`/register?next=${encodeURIComponent(next)}`}>Create an account</Link>
      </p>
    </form>
  );
}
