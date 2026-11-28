"use client";

import EmptyState from "@/components/ui/EmptyState";
import RowCard from "@/components/ui/RowCard";
import { useApp } from "@/context/AppContext";
import { byNewest, money, whenText } from "@/lib/format";

/** The user's listing requests. `empty` customises the empty message. */
export default function SubmissionList({ empty }) {
  const { submissions } = useApp();
  const rows = byNewest(submissions);
  if (!rows.length) return <EmptyState {...empty} />;
  return rows.map((r) => {
    const ev = r.kind === "EV charging";
    return (
      <RowCard
        key={r.id}
        title={r.title}
        text={`${r.kind} · ${r.area} · ${r.spots} ${ev ? "bays" : "spots"} · ₹${money(r.price)} ${r.unit === "kWh" ? "/ kWh" : "/ hr"}${r.adminNote ? ` · Note: ${r.adminNote}` : ""}`}
        status={r.status || "In review"}
        date={whenText(r.createdAt)}
      />
    );
  });
}
