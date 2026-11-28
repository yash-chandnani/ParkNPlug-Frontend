"use client";

import { useRef, useState } from "react";
import Button from "@/components/ui/Button";
import CheckGrid from "@/components/ui/CheckGrid";
import Field from "@/components/ui/Field";
import FormMessage from "@/components/ui/FormMessage";
import { useApp } from "@/context/AppContext";
import { useToast } from "@/context/ToastContext";

const FEATURES = ["Covered", "Open air", "Basement", "24/7 access", "CCTV", "Security guard", "EV socket", "Lift access"];
const CONNECTORS = ["CCS2", "Type 2", "CHAdeMO"];

const EMPTY = {
  kind: "Parking",
  title: "",
  area: "",
  address: "",
  price: "",
  spots: "",
  description: "",
  features: [],
  connectors: [],
  power: "",
  contact: "",
  phone: "",
};

export default function SellForm() {
  const { user, signIn, addSubmission, requireVerified } = useApp();
  const toast = useToast();
  const formRef = useRef(null);
  const fileRef = useRef(null);
  const [form, setForm] = useState(EMPTY);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState(null);

  const ev = form.kind === "EV charging";
  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));
  const setList = (key) => (values) => setForm((f) => ({ ...f, [key]: values }));

  const submit = async (e) => {
    e.preventDefault();
    const el = formRef.current;
    if (!requireVerified("Sign in to list your space.")) return;
    if (!el.checkValidity()) {
      el.reportValidity();
      setMsg({ text: "Fill the required fields first.", type: "bad" });
      return;
    }

    const record = {
      title: form.title.trim(),
      kind: form.kind,
      area: form.area.trim(),
      address: form.address.trim(),
      price: Math.round(Number(form.price) * 100),
      unit: ev ? "kWh" : "hour",
      spots: Number(form.spots),
      features: form.features,
      description: form.description.trim(),
      contact_name: form.contact.trim(),
      contact_phone: form.phone.trim(),
    };
    if (ev) {
      if (form.connectors.length) record.connector = form.connectors;
      const kw = Number(form.power);
      if (kw) {
        record.power_kw = kw;
        record.power = `${kw} kW`;
      }
    }

    const file = user && fileRef.current?.files?.[0];
    setBusy(true);
    try {
      await addSubmission(record, file || null);
      setMsg({ text: "Listing submitted. You can follow it in My listings while it is reviewed.", type: "ok" });
      toast("Listing submitted.");
      setForm(EMPTY);
      if (fileRef.current) fileRef.current.value = "";
    } catch (err) {
      setMsg({ text: err.message || "Something went wrong. Try again.", type: "bad" });
      toast(err.message || "Something went wrong. Try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <form ref={formRef} className="sell-form" noValidate onSubmit={submit}>
      <h2>Tell us about the space</h2>
      <div className="form-grid">
        <Field label="What are you listing">
          <select name="kind" value={form.kind} onChange={set("kind")}>
            <option value="Parking">Parking space</option>
            <option value="EV charging">EV charge point</option>
          </select>
        </Field>
        <Field label="Name of the space">
          <input name="title" type="text" placeholder="Bodakdev Villa Driveway" required value={form.title} onChange={set("title")} />
        </Field>
        <Field label="Neighbourhood">
          <input name="area" type="text" placeholder="Bodakdev" required value={form.area} onChange={set("area")} />
        </Field>
        <Field label="Full address">
          <input name="address" type="text" placeholder="Street, landmark, Ahmedabad" required value={form.address} onChange={set("address")} />
        </Field>
        <Field label={ev ? "Price per kWh (₹)" : "Price per hour (₹)"}>
          <input name="price" type="number" min="1" step="1" placeholder="Your price" required value={form.price} onChange={set("price")} />
        </Field>
        <Field label="How many spots">
          <input name="spots" type="number" min="1" step="1" placeholder="2" required value={form.spots} onChange={set("spots")} />
        </Field>
        <Field label="What drivers should know" className="span-2">
          <textarea name="description" rows={3} placeholder="Entry, hours, anything useful about the space" value={form.description} onChange={set("description")} />
        </Field>
      </div>

      <fieldset className="feature-set">
        <legend className="mono">Features</legend>
        <CheckGrid options={FEATURES} values={form.features} onChange={setList("features")} />
      </fieldset>

      <fieldset className="feature-set" hidden={!ev}>
        <legend className="mono">Charging details</legend>
        <CheckGrid options={CONNECTORS} values={form.connectors} onChange={setList("connectors")} inputClassName="connector" />
        <Field label="Power in kW">
          <input type="number" min="1" step="0.1" placeholder="7.4" value={form.power} onChange={set("power")} />
        </Field>
      </fieldset>

      <div className="photo-field">
        <span className="mono">Photo</span>
        <div hidden={!user}>
          <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp" />
          <p className="tiny">One photo of the entrance or the bays. JPG, PNG or WebP, up to 5 MB.</p>
        </div>
        <div hidden={!!user}>
          <Button variant="outline" size="sm" onClick={signIn}>
            Sign in to add a photo
          </Button>
        </div>
      </div>

      <div className="form-grid">
        <Field label="Your name">
          <input name="contact" type="text" placeholder="Your name" required value={form.contact} onChange={set("contact")} />
        </Field>
        <Field label="Phone number">
          <input name="phone" type="tel" placeholder="+91 98765 43210" required value={form.phone} onChange={set("phone")} />
        </Field>
      </div>
      <p className="form-note">
        Your listing goes to review before it appears in search. You can see it in your workspace.
        {!user ? " You'll be asked to sign in when you submit." : ""}
      </p>
      <Button type="submit" wide disabled={busy}>
        Submit listing
      </Button>
      <FormMessage message={msg} />
    </form>
  );
}
