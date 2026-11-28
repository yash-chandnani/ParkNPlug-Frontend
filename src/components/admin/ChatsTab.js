"use client";

import { useEffect, useRef, useState } from "react";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import MessageBubble from "@/components/chat/MessageBubble";
import useAdminData, { useAction } from "./useAdminData";
import { admin } from "@/services/api";
import { useSocket } from "@/context/SocketContext";
import { useToast } from "@/context/ToastContext";
import { timeText } from "@/lib/format";

function AdminThread({ conv, onChanged }) {
  const toast = useToast();
  const { socket } = useSocket();
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const listRef = useRef(null);

  useEffect(() => {
    admin.messages(conv.id).then(setMessages).catch((e) => toast(e.message));
  }, [conv.id, toast]);

  // Admins receive every new message live
  useEffect(() => {
    if (!socket) return;
    const onMsg = ({ conversationId, message }) => {
      if (conversationId === conv.id) setMessages((rows) => (rows.some((r) => r.id === message.id) ? rows : [...rows, message]));
    };
    socket.on("admin:message", onMsg);
    return () => socket.off("admin:message", onMsg);
  }, [socket, conv.id]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [messages.length]);

  const send = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    try {
      const m = await admin.send(conv.id, text.trim());
      setMessages((rows) => (rows.some((r) => r.id === m.id) ? rows : [...rows, m]));
      setText("");
      onChanged();
    } catch (err) {
      toast(err.message);
    }
  };

  return (
    <div className="chat-window admin-thread">
      <div className="chat-messages" ref={listRef}>
        {!messages.length ? <p className="chat-note mono">No messages yet.</p> : null}
        {messages.map((m) => (
          <MessageBubble key={m.id} message={m} mine={m.senderRole === "admin"} />
        ))}
      </div>
      <form className="chat-input" onSubmit={send}>
        <textarea rows={1} value={text} maxLength={2000} onChange={(e) => setText(e.target.value)} placeholder="Message both sides as ParkNPlug" aria-label="Admin message" />
        <Button type="submit" size="sm" disabled={!text.trim()}>
          Send
        </Button>
      </form>
    </div>
  );
}

export default function ChatsTab() {
  const { data, loading, reload } = useAdminData(() => admin.conversations());
  const act = useAction(reload);
  const [openId, setOpenId] = useState(null);

  if (loading && !data) return <p className="mono tiny">Loading…</p>;
  if (data && !data.length) return <EmptyState title="No chats yet." text="Chats between drivers and owners appear here." />;

  return data.map((c) => (
    <article className="row-card admin-row" key={c.id}>
      <div className="admin-row-main">
        <h3>{c.spaceTitle}</h3>
        <p className="mono admin-contact">
          Driver: {c.buyerName} ({c.buyerEmail}) · Owner: {c.sellerName} ({c.sellerEmail})
        </p>
        <p>{c.lastMessage || "No messages yet."}</p>
        {openId === c.id ? <AdminThread conv={c} onChanged={reload} /> : null}
      </div>
      <div className="row-meta">
        {c.blocked ? <span className="status rejected">Closed</span> : <span className="status answered">Open</span>}
        <span className="row-date">
          {c.messages} msgs · {timeText(c.lastMessageAt)}
        </span>
        <Button variant="outline" size="sm" onClick={() => setOpenId(openId === c.id ? null : c.id)}>
          {openId === c.id ? "Hide" : "Read"}
        </Button>
        <Button variant="outline" size="sm" onClick={() => act(() => admin.setConversation(c.id, { blocked: !c.blocked }), c.blocked ? "Chat reopened." : "Chat closed.")}>
          {c.blocked ? "Reopen" : "Close chat"}
        </Button>
      </div>
    </article>
  ));
}
