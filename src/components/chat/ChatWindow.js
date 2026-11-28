"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Button from "@/components/ui/Button";
import MessageBubble from "./MessageBubble";
import { useSocket } from "@/context/SocketContext";
import { useToast } from "@/context/ToastContext";
import * as api from "@/services/api";

export default function ChatWindow({ conversation, user, onMessage, onBack }) {
  const { socket, connected } = useSocket();
  const toast = useToast();
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [text, setText] = useState("");
  const [typing, setTyping] = useState(null);
  const [sending, setSending] = useState(false);
  const listRef = useRef(null);
  const typingTimer = useRef(null);
  const lastTypingSent = useRef(0);
  const id = conversation.id;

  const markRead = () => {
    if (socket?.connected) socket.emit("message:read", id, () => {});
    else api.chat.read(id).catch(() => {});
  };

  // History
  useEffect(() => {
    let alive = true;
    setLoading(true);
    api.chat
      .messages(id)
      .then((rows) => alive && setMessages(rows))
      .catch((err) => toast(err.message))
      .finally(() => alive && setLoading(false));
    markRead();
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  // Live events
  useEffect(() => {
    if (!socket) return;
    const join = () => socket.emit("conversation:join", id, () => {});
    join();
    socket.on("connect", join);

    const onNew = (m) => {
      if (m.conversationId !== id) return;
      setMessages((rows) => (rows.some((r) => r.id === m.id) ? rows : [...rows, m]));
      onMessage?.(m);
      if (m.senderId !== user.id) markRead();
      setTyping(null);
    };
    const onTyping = (t) => {
      if (t.conversationId !== id || t.userId === user.id) return;
      setTyping(t.name);
      clearTimeout(typingTimer.current);
      typingTimer.current = setTimeout(() => setTyping(null), 3000);
    };
    const onRead = (r) => {
      if (r.conversationId !== id || r.userId === user.id) return;
      setMessages((rows) => rows.map((m) => (m.senderId === user.id && !m.readAt ? { ...m, readAt: new Date().toISOString() } : m)));
    };
    socket.on("message:new", onNew);
    socket.on("typing", onTyping);
    socket.on("message:read", onRead);
    return () => {
      socket.emit("conversation:leave", id);
      socket.off("connect", join);
      socket.off("message:new", onNew);
      socket.off("typing", onTyping);
      socket.off("message:read", onRead);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [socket, id, user.id]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages.length, typing]);

  const send = async (e) => {
    e.preventDefault();
    const body = text.trim();
    if (!body || sending) return;
    setSending(true);
    const done = (message) => {
      setMessages((rows) => (rows.some((r) => r.id === message.id) ? rows : [...rows, message]));
      onMessage?.(message);
      setText("");
    };
    try {
      if (socket?.connected) {
        const res = await new Promise((resolve) => socket.timeout(8000).emit("message:send", { conversationId: id, body }, (err, r) => resolve(err ? { ok: false, error: "The message didn't send. Try again." } : r)));
        if (!res.ok) throw new Error(res.error);
        done(res.message);
      } else {
        done(await api.chat.send(id, body));
      }
    } catch (err) {
      toast(err.message);
    } finally {
      setSending(false);
    }
  };

  const onType = (e) => {
    setText(e.target.value);
    const now = Date.now();
    if (socket?.connected && now - lastTypingSent.current > 2000) {
      lastTypingSent.current = now;
      socket.emit("typing", id);
    }
  };

  const other = conversation.buyerId === user.id ? conversation.sellerName : conversation.buyerName;

  return (
    <div className="chat-window">
      <div className="chat-head">
        <button type="button" className="chat-back mono" onClick={onBack}>
          &lt; Chats
        </button>
        <div>
          <h2>{other}</h2>
          <p className="mono">
            <Link href={`/space/${conversation.spaceId}`}>{conversation.spaceTitle}</Link>
            {" · "}
            {connected ? "Live" : "Connecting…"}
          </p>
        </div>
      </div>
      <div className="chat-messages" ref={listRef} aria-live="polite">
        {loading ? <p className="chat-note mono">Loading messages…</p> : null}
        {!loading && !messages.length ? (
          <p className="chat-note mono">Say hello and ask about timing, the spot and the price.</p>
        ) : null}
        {messages.map((m) => (
          <MessageBubble key={m.id} message={m} mine={m.senderId === user.id} showRead />
        ))}
        {typing ? <p className="chat-note mono">{typing} is typing…</p> : null}
      </div>
      {conversation.blocked ? (
        <p className="chat-closed mono">ParkNPlug closed this chat. Contact us if you need help.</p>
      ) : (
        <form className="chat-input" onSubmit={send}>
          <textarea
            rows={1}
            maxLength={2000}
            value={text}
            onChange={onType}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) send(e);
            }}
            placeholder="Write a message"
            aria-label="Message"
          />
          <Button type="submit" size="sm" disabled={sending || !text.trim()}>
            Send
          </Button>
        </form>
      )}
      <p className="chat-safety tiny">Keep payment details off chat until you meet the owner. ParkNPlug never asks for payment.</p>
    </div>
  );
}
