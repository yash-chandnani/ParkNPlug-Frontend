"use client";

import { useApp } from "@/context/AppContext";

export default function StatStrip() {
  const { spaces, loading } = useApp();
  const ev = spaces.filter((s) => s.kind === "EV charging").length;
  const areas = new Set(spaces.map((s) => s.area)).size;
  const show = (n) => (loading ? "…" : String(n));

  const stats = [
    { value: show(spaces.length), label: "Listed spaces" },
    { value: show(ev), label: "EV charge points" },
    { value: show(areas), label: "Neighbourhoods" },
    { value: "0%", label: "Commission" },
  ];

  return (
    <div className="stat-strip">
      <div className="wrap stats">
        {stats.map((s) => (
          <div className="stat" key={s.label}>
            <strong>{s.value}</strong>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
