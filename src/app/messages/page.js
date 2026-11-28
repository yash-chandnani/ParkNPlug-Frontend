import { Suspense } from "react";
import MessagesView from "@/components/chat/MessagesView";

export const metadata = { title: "Messages" };

export default function MessagesPage() {
  return (
    <section className="view">
      <div className="wrap page-head">
        <p className="crumb mono">Messages</p>
        <h1>Talk to the owner directly.</h1>
      </div>
      <div className="wrap workspace-body messages-body">
        <Suspense>
          <MessagesView />
        </Suspense>
      </div>
    </section>
  );
}
