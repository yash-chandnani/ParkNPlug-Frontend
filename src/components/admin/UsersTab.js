"use client";

import { useEffect, useState } from "react";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import AdminToolbar from "./AdminToolbar";
import useAdminData, { useAction } from "./useAdminData";
import { admin } from "@/services/api";
import { whenText } from "@/lib/format";

export default function UsersTab() {
  const [search, setSearch] = useState("");
  const [q, setQ] = useState("");
  useEffect(() => {
    const t = setTimeout(() => setQ(search.trim()), 300);
    return () => clearTimeout(t);
  }, [search]);
  const { data, loading, reload } = useAdminData(() => admin.users({ q }), [q]);
  const act = useAction(reload);

  return (
    <>
      <AdminToolbar search={search} onSearch={setSearch} />
      {loading && !data ? <p className="mono tiny">Loading…</p> : null}
      {data && !data.length ? <EmptyState title="No users found." text="Try another search." /> : null}
      {data?.map((u) => (
        <article className="row-card admin-row" key={u.id}>
          <div className="admin-row-main">
            <h3>{u.name}</h3>
            <p className="mono admin-contact">
              {u.email}
              {u.phone ? ` · ${u.phone}` : ""}
            </p>
            <p className="mono admin-sub">
              Joined {whenText(u.createdAt)}
              {u.lastLoginAt ? ` · last sign-in ${whenText(u.lastLoginAt)}` : ""}
            </p>
          </div>
          <div className="row-meta">
            {u.role === "admin" ? <span className="status approved">Admin</span> : null}
            <span className={"status " + (u.verified ? "answered" : "new")}>{u.verified ? "Verified" : "Unverified"}</span>
            {u.blocked ? <span className="status rejected">Blocked</span> : null}
            {u.role !== "admin" ? (
              <Button variant="outline" size="sm" onClick={() => act(() => admin.setUser(u.id, { blocked: !u.blocked }), u.blocked ? "User unblocked." : "User blocked.")}>
                {u.blocked ? "Unblock" : "Block"}
              </Button>
            ) : null}
          </div>
        </article>
      ))}
    </>
  );
}
