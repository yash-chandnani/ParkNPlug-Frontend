"use client";

import { ToastProvider } from "./ToastContext";
import { AppProvider } from "./AppContext";
import { SocketProvider } from "./SocketContext";
import useReveal from "@/hooks/useReveal";
import KeepAwake from "@/components/layout/KeepAwake";

function RevealWatcher() {
  useReveal();
  return null;
}

export default function Providers({ children }) {
  return (
    <ToastProvider>
      <AppProvider>
        <SocketProvider>
          <RevealWatcher />
          <KeepAwake />
          {children}
        </SocketProvider>
      </AppProvider>
    </ToastProvider>
  );
}
