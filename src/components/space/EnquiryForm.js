"use client";

import { forwardRef, useState } from "react";
import Button from "@/components/ui/Button";
import Field from "@/components/ui/Field";
import FormMessage from "@/components/ui/FormMessage";
import { useApp } from "@/context/AppContext";
import { useToast } from "@/context/ToastContext";

const EnquiryForm = forwardRef(function EnquiryForm({ spaceId, nameRef }, ref) {
  const { user, addEnquiry } = useApp();
  const toast = useToast();
  const [name, setName] = useState(user?.name || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setMsg({ text: "Add your name and phone number.", type: "bad" });
      return;
    }
    setBusy(true);
    try {
      await addEnquiry({ space: spaceId, name: name.trim(), phone: phone.trim(), note: note.trim() });
      setName("");
      setPhone("");
      setNote("");
      setMsg({ text: "Enquiry sent. The owner will reply directly.", type: "ok" });
      toast("Enquiry sent.");
    } catch (err) {
      setMsg({ text: err.message || "Something went wrong. Try again.", type: "bad" });
    } finally {
      setBusy(false);
    }
  };

  return (
    <form className="enquiry-form" noValidate onSubmit={submit} ref={ref}>
      <h3>Contact the owner</h3>
      <p className="tiny">Free. No booking fee. The owner replies directly.</p>
      <div className="form-row">
        <Field label="Your name" mono={false}>
          <input ref={nameRef} type="text" placeholder="Your name" required value={name} onChange={(e) => setName(e.target.value)} />
        </Field>
        <Field label="Phone" mono={false}>
          <input type="tel" placeholder="+91 98765 43210" required value={phone} onChange={(e) => setPhone(e.target.value)} />
        </Field>
      </div>
      <Field label="When and what do you need" mono={false}>
        <textarea rows={3} placeholder="Tomorrow at 9 am, one SUV" value={note} onChange={(e) => setNote(e.target.value)} />
      </Field>
      <Button size="sm" type="submit" style={{ marginTop: 10 }} disabled={busy}>
        Send enquiry
      </Button>
      <FormMessage message={msg} />
    </form>
  );
});

export default EnquiryForm;
