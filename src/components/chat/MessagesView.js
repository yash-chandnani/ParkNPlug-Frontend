"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import ConversationList from "./ConversationList";
import ChatWindow from "./ChatWindow";
import { useApp } from "@/context/AppContext";
import { useSocket } from "@/context/SocketContext";
import * as api from "@/services/api";

export default function MessagesView() {
  const { user, authReady, signIn, requireVerified } = useApp();
  const { socket, refreshUnread, setUnread } = useSocket();
  const params = useSearchParams();
  const router = useRouter();
  const activeId = params.get("c");
  const [conversations, setConversations] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(() => {
    if (!user?.verified) return;
    api.chat
      .list()
      .then(setConversations)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [user]);

  useEffect(() => {
    load();
    setUnread?.(0);
  }, [load, setUnread]);

  // Keep the list fresh when messages arrive anywhere
  useEffect(() => {
    if (!socket) return;
    const onNotify = () => load();
    socket.on("notify:new", onNotify);
    return () => socket.off("notify:new", onNotify);
  }, [socket, load]);

  // Opening a chat that is not in the list yet (just created)
  useEffect(() => {
    if (!activeId || conversations.some((c) => c.id === activeId) || !user?.verified) return;
    api.chat
      .get(activeId)
      .then((c) => setConversations((rows) => [c, ...rows.filter((r) => r.id !== c.id)]))
      .catch(() => {});
  }, [activeId, conversations, user]);

  const select = (id) => {
    router.push(`/messages?c=${id}`);
    setConversations((rows) => rows.map((c) => (c.id === id ? { ...c, unread: 0 } : c)));
    refreshUnread();
  };

  const onMessage = useCallback((m) => {
    setConversations((rows) => {
      const next = rows.map((c) =>
        c.id === m.conversationId ? { ...c, lastMessage: m.body, lastMessageAt: m.createdAt } : c
      );
      return next.sort((a, b) => new Date(b.lastMessageAt) - new Date(a.lastMessageAt));
    });
  }, []);

  if (!authReady) return <p className="chat-note mono">Loading…</p>;
  if (!user) {
    return (
      <EmptyState
        title="Sign in to see your messages."
        text="Chat directly with space owners and drivers."
        action={<Button onClick={signIn}>Sign in</Button>}
      />
    );
  }
  if (!user.verified) {
    return (
      <EmptyState
        title="Verify your email to chat."
        text="We only allow verified accounts to message each other."
        action={<Button onClick={() => requireVerified()}>Verify email</Button>}
      />
    );
  }

  const active = conversations.find((c) => c.id === activeId);

  return (
    <div className={"chat-shell" + (active ? " has-active" : "")}>
      <aside className="chat-side">
        {loading ? <p className="chat-note mono">Loading chats…</p> : (
          <ConversationList conversations={conversations} activeId={activeId} userId={user.id} onSelect={select} />
        )}
      </aside>
      <section className="chat-main">
        {active ? (
          <ChatWindow key={active.id} conversation={active} user={user} onMessage={onMessage} onBack={() => router.push("/messages")} />
        ) : (
          <div className="chat-empty">
            <h3>Pick a chat.</h3>
            <p>Your conversations with owners and drivers appear on the left.</p>
          </div>
        )}
      </section>
    </div>
  );
}
