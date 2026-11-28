"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { io } from "socket.io-client";
import * as api from "@/services/api";
import { useApp } from "./AppContext";
import { useToast } from "./ToastContext";

const SocketContext = createContext({ socket: null, connected: false, unread: 0, refreshUnread: () => {} });

const SOCKET_URL = process.env.NEXT_PUBLIC_SOCKET_URL || "http://localhost:4000";

/** One Socket.IO connection per signed-in, verified user. */
export function SocketProvider({ children }) {
  const { user } = useApp();
  const toast = useToast();
  const pathname = usePathname();
  const pathRef = useRef(pathname);
  const [socket, setSocket] = useState(null);
  const [connected, setConnected] = useState(false);
  const [unread, setUnread] = useState(0);

  pathRef.current = pathname;

  const refreshUnread = useCallback(() => {
    if (!user?.verified) return setUnread(0);
    api.chat.unread().then(setUnread).catch(() => {});
  }, [user]);

  useEffect(() => {
    if (!user?.verified) {
      setSocket(null);
      setUnread(0);
      return;
    }
    const s = io(SOCKET_URL, {
      // A fresh short-lived token on every (re)connect
      auth: (cb) => api.socketToken().then((token) => cb({ token })).catch(() => cb({})),
      transports: ["websocket", "polling"],
      reconnectionDelayMax: 10000,
    });
    s.on("connect", () => setConnected(true));
    s.on("disconnect", () => setConnected(false));
    s.on("notify:new", ({ message }) => {
      if (!pathRef.current?.startsWith("/messages")) {
        setUnread((n) => n + 1);
        toast(`New message from ${message.senderName}`);
      }
    });
    setSocket(s);
    refreshUnread();
    return () => {
      s.disconnect();
      setConnected(false);
    };
  }, [user, toast, refreshUnread]);

  return (
    <SocketContext.Provider value={{ socket, connected, unread, setUnread, refreshUnread }}>
      {children}
    </SocketContext.Provider>
  );
}

export const useSocket = () => useContext(SocketContext);
