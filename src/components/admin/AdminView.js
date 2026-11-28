"use client";

import { useState } from "react";
import Tabs from "@/components/ui/Tabs";
import AccountPanel from "@/components/workspace/AccountPanel";
import OverviewTab from "./OverviewTab";
import SubmissionsTab from "./SubmissionsTab";
import EnquiriesTab from "./EnquiriesTab";
import SpacesTab from "./SpacesTab";
import UsersTab from "./UsersTab";
import ChatsTab from "./ChatsTab";

const TABS = [
  { key: "overview", label: "Overview" },
  { key: "listings", label: "Listing requests" },
  { key: "enquiries", label: "Enquiries" },
  { key: "spaces", label: "Spaces" },
  { key: "users", label: "Users" },
  { key: "chats", label: "Chats" },
];

export default function AdminView() {
  const [tab, setTab] = useState("overview");
  return (
    <section className="view" id="view-admin">
      <div className="wrap page-head">
        <p className="crumb mono">Admin panel</p>
        <h1>Connect drivers and owners.</h1>
        <AccountPanel />
      </div>
      <div className="wrap workspace-body">
        <Tabs tabs={TABS} active={tab} onChange={setTab} label="Admin sections" />
        <div className="tab-panel" role="tabpanel">
          {tab === "overview" && <OverviewTab onOpen={setTab} />}
          {tab === "listings" && <SubmissionsTab />}
          {tab === "enquiries" && <EnquiriesTab />}
          {tab === "spaces" && <SpacesTab />}
          {tab === "users" && <UsersTab />}
          {tab === "chats" && <ChatsTab />}
        </div>
      </div>
    </section>
  );
}
