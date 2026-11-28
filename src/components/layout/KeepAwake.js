"use client";

import { useEffect } from "react";

/**
 * Wakes the backend (e.g. Render free plan) as soon as someone opens the site,
 * and keeps pinging it while a tab is open.
 * Controlled by NEXT_PUBLIC_KEEP_BACKEND_AWAKE=true|false in .env.local / Vercel.
 */
const ENABLED = process.env.NEXT_PUBLIC_KEEP_BACKEND_AWAKE === "true";
const BACKEND = (process.env.NEXT_PUBLIC_SOCKET_URL || "").replace(/\/$/, "");
const MINUTES = Number(process.env.NEXT_PUBLIC_KEEP_AWAKE_MINUTES) || 10;

export default function KeepAwake() {
  useEffect(() => {
    if (!ENABLED || !BACKEND) return;
    const ping = () => fetch(`${BACKEND}/health`, { mode: "no-cors", cache: "no-store" }).catch(() => {});
    ping();
    const timer = setInterval(() => {
      if (document.visibilityState === "visible") ping();
    }, MINUTES * 60 * 1000);
    return () => clearInterval(timer);
  }, []);

  return null;
}
