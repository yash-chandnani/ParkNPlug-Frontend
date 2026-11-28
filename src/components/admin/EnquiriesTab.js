"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import AdminToolbar from "./AdminToolbar";
import useAdminData, { useAction } from "./useAdminData";
import { admin } from "@/services/api";
import { whenText } from "@/lib/format";

const STATUSES = ["New", "Contacted", "Connected", "Closed"];

export default function EnquiriesTab() {
  const [status, setStatus] = useState("");
  const { data, loading, reload } = useAdminData(() => admin.enquiries({ status }), [status]);
  const act = useAction(reload);
  return (
    <>
      <AdminToolbar statuses={STATUSES} status={status} onStatus={setStatus} />
      {loading && !data ? <p className="mono tiny">Loading…</p> : null}
      {data && !data.length ? <EmptyState title="No enquiries." text="New enquiries from drivers appear here." /> : null}
      {data?.map((e) => (
        <article className="row-card admin-row" key={e.id}>
          <div className="admin-row-main">
            <h3>{e.spaceTitle}</h3>
            <p>{e.note || "No note added."}</p>
            <div className="admin-pair">
              <p className="mono admin-contact">
                Driver: {e.buyerName} · <a href={`tel:${e.buyerPhone}`}>{e.buyerPhone}</a>
                {e.buyerEmail ? ` · ${e.buyerEmail}` : ""}
              </p>
              <p className="mono admin-contact">
                Owner: {e.sellerName} · {e.sellerPhone ? <a href={`tel:${e.sellerPhone}`}>{e.sellerPhone}</a> : "no phone"}
                {e.sellerEmail ? ` · ${e.sellerEmail}` : ""}
              </p>
            </div>
          </div>
          <div className="row-meta">
            <span className={"status " + e.status.toLowerCase()}>{e.status}</span>
            <span className="row-date">{whenText(e.createdAt)}</span>
            <select
              aria-label="Change status"
              className="admin-select"
              value={e.status}
              onChange={(ev) => act(() => admin.setEnquiry(e.id, { status: ev.target.value }), `Marked as ${ev.target.value}.`)}
            >
              {STATUSES.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
            <Button variant="outline" size="sm" href={`/space/${e.spaceId}`}>
              Space
            </Button>
          </div>
        </article>
      ))}
    </>
  );
}
