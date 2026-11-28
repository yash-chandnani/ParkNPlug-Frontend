"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Button from "@/components/ui/Button";
import Field from "@/components/ui/Field";
import FormMessage from "@/components/ui/FormMessage";
import { useApp } from "@/context/AppContext";
import { useToast } from "@/context/ToastContext";
import { safeNext } from "@/lib/safeNext";
import * as api from "@/services/api";

export default function VerifyForm() {
  const params = useSearchParams();
  const router = useRouter();
  const toast = useToast();
  const { user, setUser } = useApp();
  const next = safeNext(params.get("next"));
  const [email, setEmail] = useState(params.get("email") || user?.email || "");
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    try {
      const u = await api.verifyEmail({ email, code: code.trim() });
      setUser(u);
      toast("Email verified. Welcome to ParkNPlug.");
      router.push(next);
      router.refresh();
    } catch (err) {
      setMsg({ text: err.message, type: "bad" });
    } finally {
      setBusy(false);
    }
  };

  const resend = async () => {
    try {
      await api.resendCode(email);
      setMsg({ text: "A new code is on its way. Check your inbox and spam folder.", type: "ok" });
    } catch (err) {
      setMsg({ text: err.message, type: "bad" });
    }
  };

  return (
    <form className="sell-form" noValidate onSubmit={submit}>
      <h2>Verify your email</h2>
      <div className="form-grid one-col">
        <Field label="Email">
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        </Field>
        <Field label="6-digit code">
          <input
            inputMode="numeric"
            autoComplete="one-time-code"
            pattern="\d{6}"
            maxLength={6}
            required
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
            placeholder="123456"
          />
        </Field>
      </div>
      <Button type="submit" wide disabled={busy || code.length !== 6}>
        {busy ? "Checking…" : "Verify email"}
      </Button>
      <FormMessage message={msg} />
      <p className="auth-links">
        <span>No code?</span>
        <button type="button" className="link-btn" onClick={resend}>
          Send a new code
        </button>
      </p>
    </form>
  );
}
