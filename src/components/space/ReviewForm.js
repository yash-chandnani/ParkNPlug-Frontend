"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import Field from "@/components/ui/Field";
import FormMessage from "@/components/ui/FormMessage";
import { useApp } from "@/context/AppContext";
import { useToast } from "@/context/ToastContext";

export default function ReviewForm({ spaceId }) {
  const { user, signIn, addReview, requireVerified } = useApp();
  const toast = useToast();
  const author = user?.name || "";
  const [stars, setStars] = useState("5");
  const [words, setWords] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState(null);

  if (!user) {
    return (
      <div className="review-form">
        <h3>Parked here?</h3>
        <p>Sign in to leave a rating and tell other drivers what to expect.</p>
        <Button variant="outline" size="sm" style={{ marginTop: 12 }} onClick={signIn}>
          Sign in to write a review
        </Button>
      </div>
    );
  }

  if (!user.verified) {
    return (
      <div className="review-form">
        <h3>Parked here?</h3>
        <p>Verify your email to leave a rating.</p>
        <Button variant="outline" size="sm" style={{ marginTop: 12 }} onClick={() => requireVerified()}>
          Verify email
        </Button>
      </div>
    );
  }

  const submit = async (e) => {
    e.preventDefault();
    if (!words.trim()) {
      setMsg({ text: "Add a few words.", type: "bad" });
      return;
    }
    setBusy(true);
    try {
      await addReview({ space: spaceId, stars: Number(stars), words: words.trim() });
      setWords("");
      setMsg(null);
      toast("Review added.");
    } catch (err) {
      setMsg({ text: err.message || "Something went wrong. Try again.", type: "bad" });
      toast(err.message || "Something went wrong. Try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <form className="review-form" noValidate onSubmit={submit}>
      <h3>Write a review</h3>
      <div className="form-row">
        <Field label="Your name" mono={false}>
          <input type="text" value={author} readOnly title="Reviews use your account name" />
        </Field>
        <Field label="Rating" mono={false}>
          <select value={stars} onChange={(e) => setStars(e.target.value)}>
            {[5, 4, 3, 2, 1].map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? "star" : "stars"}
              </option>
            ))}
          </select>
        </Field>
      </div>
      <Field label="Your review" mono={false}>
        <textarea rows={3} placeholder="How was the space, the entry and the owner?" required value={words} onChange={(e) => setWords(e.target.value)} />
      </Field>
      <Button size="sm" type="submit" disabled={busy}>
        Post review
      </Button>
      <FormMessage message={msg} />
    </form>
  );
}
