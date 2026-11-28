"use client";

import useAdminData from "./useAdminData";
import { admin } from "@/services/api";

const CARDS = [
  { key: "pendingListings", label: "Listings to review", tab: "listings" },
  { key: "newEnquiries", label: "New enquiries", tab: "enquiries" },
  { key: "activeSpaces", label: "Live spaces", tab: "spaces" },
  { key: "hiddenSpaces", label: "Hidden spaces", tab: "spaces" },
  { key: "users", label: "Users", tab: "users" },
  { key: "unverifiedUsers", label: "Unverified users", tab: "users" },
  { key: "conversations", label: "Chats", tab: "chats" },
  { key: "messagesToday", label: "Messages in 24 h", tab: "chats" },
];

export default function OverviewTab({ onOpen }) {
  const { data, loading } = useAdminData(() => admin.stats());
  return (
    <div className="admin-stats">
      {CARDS.map((c) => (
        <button type="button" key={c.key} className="admin-stat" onClick={() => onOpen(c.tab)}>
          <strong>{loading || !data ? "…" : data[c.key]}</strong>
          <span className="mono">{c.label}</span>
        </button>
      ))}
    </div>
  );
}
