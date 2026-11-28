"use client";

import { useState } from "react";
import Tabs from "@/components/ui/Tabs";
import AccountPanel from "./AccountPanel";
import EnquiryList from "./EnquiryList";
import SavedList from "./SavedList";
import SubmissionList from "./SubmissionList";

const TABS = [
  { key: "saved", label: "Saved" },
  { key: "enquiries", label: "Enquiries" },
  { key: "listings", label: "My listings" },
];

export default function WorkspaceView() {
  const [tab, setTab] = useState("saved");
  return (
    <section className="view" id="view-workspace">
      <div className="wrap page-head">
        <p className="crumb mono">My workspace</p>
        <h1>Your spaces, in one place.</h1>
        <AccountPanel />
      </div>
      <div className="wrap workspace-body">
        <Tabs tabs={TABS} active={tab} onChange={setTab} label="Workspace sections" />
        <div className="tab-panel" role="tabpanel" hidden={tab !== "saved"}>
          <SavedList />
        </div>
        <div className="tab-panel" role="tabpanel" hidden={tab !== "enquiries"}>
          <EnquiryList />
        </div>
        <div className="tab-panel" role="tabpanel" hidden={tab !== "listings"}>
          <SubmissionList
            empty={{ title: "No listings yet.", text: "List a space and it will show here while it is in review.", href: "/sell", linkLabel: "List a space" }}
          />
        </div>
      </div>
    </section>
  );
}
