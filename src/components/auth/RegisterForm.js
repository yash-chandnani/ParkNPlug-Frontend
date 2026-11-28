"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import Button from "@/components/ui/Button";
import Field from "@/components/ui/Field";
import FormMessage from "@/components/ui/FormMessage";
import Turnstile, { captchaEnabled } from "./Turnstile";
import { useApp } from "@/context/AppContext";
import { safeNext } from "@/lib/safeNext";
import * as api from "@/services/api";

// Same rules as the backend, so people see problems before sending.
function checkLocal({ name, password }) {
  const n = name.trim().replace(/\s+/g, " ");
  if (n.length < 2 || !/^[\p{L}][\p{L}\p{M} .'-]*$/u.test(n)) return "Use letters only in your name.";
  if (password.length < 8 || !/[A-Za-z]/.test(password) || !/\d/.test(password))
    return "Password needs 8+ characters with letters and numbers.";
  return null;
}

export default function RegisterForm() {
  const params = useSearchParams();
  const router = useRouter();
  const { setUser } = useApp();
  const next = safeNext(params.get("next"));
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "" });
  const [captchaToken, setCaptchaToken] = useState("");
  const [captchaReset, setCaptchaReset] = useState(0);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState(null);
  const onToken = useCallback((t) => setCaptchaToken(t), []);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    const local = checkLocal(form);
    if (local) return setMsg({ text: local, type: "bad" });
    if (captchaEnabled && !captchaToken) return setMsg({ text: "Complete the check that you're human.", type: "bad" });
    setBusy(true);
    setMsg(null);
    try {
      const user = await api.register({ ...form, captchaToken });
      setUser(user);
      router.push(`/verify?email=${encodeURIComponent(user.email)}&next=${encodeURIComponent(next)}`);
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
      <h2>Create an account</h2>
      <div className="form-grid">
        <Field label="Full name" className="span-2">
          <input type="text" autoComplete="name" required maxLength={50} value={form.name} onChange={set("name")} placeholder="Priya Mehta" />
        </Field>
        <Field label="Email" className="span-2">
          <input type="email" autoComplete="email" required value={form.email} onChange={set("email")} placeholder="you@example.com" />
        </Field>
        <Field label="Phone (optional)">
          <input type="tel" autoComplete="tel" value={form.phone} onChange={set("phone")} placeholder="+91 98765 43210" />
        </Field>
        <Field label="Password">
          <input type="password" autoComplete="new-password" required value={form.password} onChange={set("password")} placeholder="8+ letters and numbers" />
        </Field>
      </div>
      <p className="form-note">We send a 6-digit code to your email. Temporary email addresses are not accepted.</p>
      <Turnstile onToken={onToken} resetKey={captchaReset} />
      <Button type="submit" wide disabled={busy}>
        {busy ? "Creating account…" : "Create account"}
      </Button>
      <FormMessage message={msg} />
      <p className="auth-links">
        <span>Already have an account?</span>
        <Link href={`/login?next=${encodeURIComponent(next)}`}>Sign in</Link>
      </p>
    </form>
  );
}
