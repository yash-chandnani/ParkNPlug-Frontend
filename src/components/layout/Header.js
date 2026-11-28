"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Brand from "./Brand";
import Button from "@/components/ui/Button";
import { useApp } from "@/context/AppContext";
import { useSocket } from "@/context/SocketContext";

const NAV = [
  { href: "/", label: "Home", match: (p) => p === "/" },
  { href: "/explore", label: "Find parking", match: (p) => p === "/explore" },
  { href: "/ev", label: "EV charging", match: (p) => p === "/ev" },
  { href: "/#how", label: "How it works", match: () => false },
  { href: "/workspace", label: "My workspace", match: (p) => p === "/workspace" },
];

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, signIn } = useApp();
  const { unread } = useSocket();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const nav = [
    ...NAV,
    ...(user ? [{ href: "/messages", label: "Messages", match: (p) => p.startsWith("/messages"), badge: unread }] : []),
    ...(user?.role === "admin" ? [{ href: "/admin", label: "Admin", match: (p) => p.startsWith("/admin") }] : []),
    // The header Sign in button is hidden on small screens, so offer it in the menu
    ...(!user ? [{ href: "/login", label: "Sign in", match: (p) => p === "/login", mobileOnly: true }] : []),
  ];

  return (
    <header className="site-header">
      <div className="wrap header-in">
        <Brand />
        <nav className={"nav" + (open ? " open" : "")} id="nav" aria-label="Main">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={"nav-link" + (item.match(pathname) ? " is-on" : "") + (item.mobileOnly ? " mobile-only" : "")}
              onClick={() => setOpen(false)}
            >
              {item.label}
              {item.badge ? (
                <span className="nav-badge" aria-label={`${item.badge} unread`}>
                  {item.badge > 99 ? "99+" : item.badge}
                </span>
              ) : null}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <Button variant="ghost" size="sm" onClick={() => (user ? router.push("/workspace") : signIn())}>
            {user ? "My account" : "Sign in"}
          </Button>
          <Button variant="lime" size="sm" href="/sell">
            List a space
          </Button>
          <button
            className="menu-btn"
            type="button"
            aria-expanded={open}
            aria-controls="nav"
            onClick={() => setOpen((o) => !o)}
          >
            Menu
          </button>
        </div>
      </div>
    </header>
  );
}
