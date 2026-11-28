"use client";

import { useEffect, useState } from "react";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import AdminToolbar from "./AdminToolbar";
import useAdminData, { useAction } from "./useAdminData";
import { admin } from "@/services/api";
import { useApp } from "@/context/AppContext";
import { money } from "@/lib/format";

export default function SpacesTab() {
  const { reloadSpaces } = useApp();
  const [search, setSearch] = useState("");
  const [q, setQ] = useState("");
  useEffect(() => {
    const t = setTimeout(() => setQ(search.trim()), 300);
    return () => clearTimeout(t);
  }, [search]);
  const { data, loading, reload } = useAdminData(() => admin.spaces({ q }), [q]);
  const act = useAction(async () => {
    await reload();
    await reloadSpaces();
  });

  return (
    <>
      <AdminToolbar search={search} onSearch={setSearch} />
      {loading && !data ? <p className="mono tiny">Loading…</p> : null}
      {data && !data.length ? <EmptyState title="No spaces found." text="Try another search." /> : null}
      {data?.map((s) => (
        <article className="row-card admin-row" key={s.id}>
          <div className="admin-row-main">
            <h3>{s.title}</h3>
            <p>
              {s.kind} · {s.area} · ₹{money(s.price)} {s.unit === "kWh" ? "/ kWh" : "/ hr"} · {s.free} of {s.spots} free
            </p>
            <p className="mono admin-contact">
              Owner: {s.host} · {s.ownerPhone || "no phone"}
              {s.ownerEmail ? ` · ${s.ownerEmail}` : ""}
            </p>
          </div>
          <div className="row-meta">
            <span className={"status " + (s.active ? "approved" : "closed")}>{s.active ? "Live" : "Hidden"}</span>
            <Button variant="outline" size="sm" href={`/space/${s.id}`}>
              Open
            </Button>
            <Button variant="outline" size="sm" onClick={() => act(() => admin.setSpace(s.id, { active: !s.active }), s.active ? "Space hidden." : "Space is live.")}>
              {s.active ? "Hide" : "Show"}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                if (window.confirm(`Delete "${s.title}"? Its reviews, enquiries and chats are deleted too.`)) {
                  act(() => admin.deleteSpace(s.id), "Space deleted.");
                }
              }}
            >
              Delete
            </Button>
          </div>
        </article>
      ))}
    </>
  );
}
