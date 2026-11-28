"use client";

import { useEffect, useRef, useState } from "react";
import AiResultCard from "./AiResultCard";
import { askAssistant } from "@/services/api";

const SUGGESTIONS = ["Covered parking near me", "Fast EV charger with CCS2", "Parking in Bodakdev under ₹60"];
const NEAR = /\b(near|nearby|around|close to me|closest|nearest)\b/i;

function getLocation() {
  return new Promise((resolve) => {
    if (!navigator.geolocation) return resolve(null);
    navigator.geolocation.getCurrentPosition(
      (p) => resolve({ lat: p.coords.latitude, lng: p.coords.longitude }),
      () => resolve(null),
      { enableHighAccuracy: false, timeout: 8000, maximumAge: 5 * 60 * 1000 }
    );
  });
}

/** Floating "Ask AI" assistant. Results always come from real listings. */
export default function AiAssistant() {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [location, setLocation] = useState(null);
  const [items, setItems] = useState([
    { role: "ai", text: "Hi! Tell me what you need, like “covered parking near me under ₹80” or “fast EV charger in Prahladnagar”." },
  ]);
  const listRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 50);
  }, [open]);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [items, busy]);

  const ask = async (message) => {
    const q = message.trim();
    if (!q || busy) return;
    setText("");
    setItems((rows) => [...rows, { role: "user", text: q }]);
    setBusy(true);
    try {
      let loc = location;
      if (!loc && NEAR.test(q)) {
        loc = await getLocation();
        if (loc) setLocation(loc);
      }
      const res = await askAssistant({ message: q, ...(loc || {}) });
      const note = res.needsLocation ? " Allow location access to sort results by distance." : "";
      setItems((rows) => [...rows, { role: "ai", text: res.reply + note, results: res.results }]);
    } catch (err) {
      setItems((rows) => [...rows, { role: "ai", text: err.message }]);
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <button type="button" className="ai-fab" aria-expanded={open} aria-controls="ai-panel" onClick={() => setOpen((o) => !o)}>
        {open ? "Close" : "Ask AI"}
      </button>
      <div className="ai-panel" id="ai-panel" role="dialog" aria-label="ParkNPlug assistant" hidden={!open}>
        <div className="ai-head">
          <strong>ParkNPlug assistant</strong>
          <span className="mono">Finds real listed spaces</span>
        </div>
        <div className="ai-messages" ref={listRef} aria-live="polite">
          {items.map((m, i) => (
            <div key={i} className={"ai-msg " + m.role}>
              <p>{m.text}</p>
              {m.results?.length ? (
                <div className="ai-results">
                  {m.results.map((s) => (
                    <AiResultCard key={s.id} space={s} onOpen={() => setOpen(false)} />
                  ))}
                </div>
              ) : null}
            </div>
          ))}
          {busy ? <p className="ai-msg ai mono">Searching…</p> : null}
        </div>
        {items.length === 1 ? (
          <div className="ai-suggest">
            {SUGGESTIONS.map((s) => (
              <button type="button" key={s} className="chip" onClick={() => ask(s)}>
                {s}
              </button>
            ))}
          </div>
        ) : null}
        <form
          className="chat-input"
          onSubmit={(e) => {
            e.preventDefault();
            ask(text);
          }}
        >
          <input ref={inputRef} type="text" maxLength={300} value={text} onChange={(e) => setText(e.target.value)} placeholder="Find parking near me…" aria-label="Ask the assistant" />
          <button className="btn btn-lime btn-sm" type="submit" disabled={busy || !text.trim()}>
            Ask
          </button>
        </form>
      </div>
    </>
  );
}
