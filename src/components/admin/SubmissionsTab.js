"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import AdminToolbar from "./AdminToolbar";
import useAdminData, { useAction } from "./useAdminData";
import { admin } from "@/services/api";
import { money, whenText } from "@/lib/format";

function SubmissionRow({ s, act }) {
  const [lat, setLat] = useState("");
  const [lng, setLng] = useState("");
  const [note, setNote] = useState("");
  const open = s.status !== "Approved";
  return (
    <article className="row-card admin-row">
      <div className="admin-row-main">
        <h3>{s.title}</h3>
        <p>
          {s.kind} · {s.area} · {s.address} · {s.spots} {s.kind === "EV charging" ? "bays" : "spots"} · ₹{money(s.price)}{" "}
          {s.unit === "kWh" ? "/ kWh" : "/ hr"}
        </p>
        {s.description ? <p>{s.description}</p> : null}
        <p className="admin-contact mono">
          Seller: {s.contact_name} · {s.contact_phone}
          {s.userEmail ? ` · ${s.userEmail}` : ""}
        </p>
        {s.features?.length ? <p className="mono admin-sub">{s.features.join(" · ")}</p> : null}
        {s.photo ? (
          <a className="mono admin-sub" href={s.photo} target="_blank" rel="noopener noreferrer">
            View photo
          </a>
        ) : null}
        {open ? (
          <div className="admin-actions">
            <input aria-label="Latitude" placeholder="Lat (23.03)" value={lat} onChange={(e) => setLat(e.target.value)} />
            <input aria-label="Longitude" placeholder="Lng (72.55)" value={lng} onChange={(e) => setLng(e.target.value)} />
            <Button
              size="sm"
              onClick={() =>
                act(() => admin.approve(s.id, { lat: lat ? Number(lat) : undefined, lng: lng ? Number(lng) : undefined }), "Approved. The space is live.")
              }
            >
              Approve
            </Button>
            <input aria-label="Note to seller" placeholder="Note to seller" value={note} onChange={(e) => setNote(e.target.value)} />
            <Button variant="outline" size="sm" onClick={() => act(() => admin.setSubmission(s.id, { status: "Needs changes", admin_note: note }), "Marked as needs changes.")}>
              Needs changes
            </Button>
            <Button variant="outline" size="sm" onClick={() => act(() => admin.setSubmission(s.id, { status: "Rejected", admin_note: note }), "Listing rejected.")}>
              Reject
            </Button>
          </div>
        ) : null}
      </div>
      <div className="row-meta">
        <span className={"status " + s.status.toLowerCase()}>{s.status}</span>
        <span className="row-date">{whenText(s.createdAt)}</span>
        {s.space_id ? (
          <Button variant="outline" size="sm" href={`/space/${s.space_id}`}>
            Open space
          </Button>
        ) : null}
      </div>
    </article>
  );
}

export default function SubmissionsTab() {
  const [status, setStatus] = useState("In review");
  const { data, loading, reload } = useAdminData(() => admin.submissions({ status }), [status]);
  const act = useAction(reload);
  return (
    <>
      <AdminToolbar statuses={["In review", "Needs changes", "Approved", "Rejected"]} status={status} onStatus={setStatus} />
      <p className="tiny admin-help">Leave latitude and longitude empty to place the space in central Ahmedabad on the map.</p>
      {loading && !data ? <p className="mono tiny">Loading…</p> : null}
      {data && !data.length ? <EmptyState title="Nothing here." text="No listing requests with this status." /> : null}
      {data?.map((s) => <SubmissionRow key={s.id} s={s} act={act} />)}
    </>
  );
}
