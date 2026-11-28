"use client";

import Button from "@/components/ui/Button";
import { useApp } from "@/context/AppContext";

export default function AccountPanel() {
  const { user, signIn, signOut, requireVerified } = useApp();
  return (
    <div className="account-panel">
      {user ? (
        <>
          <div className="who">
            <strong>{user.name || "Signed in"}</strong>
            <span>
              {user.email}
              {user.verified ? "" : " · email not verified"}
            </span>
          </div>
          <div className="account-actions">
            {!user.verified ? (
              <Button size="sm" onClick={() => requireVerified()}>
                Verify email
              </Button>
            ) : null}
            <Button variant="outline" size="sm" href="/messages">
              Messages
            </Button>
            {user.role === "admin" ? (
              <Button variant="outline" size="sm" href="/admin">
                Admin panel
              </Button>
            ) : null}
            <Button variant="outline" size="sm" onClick={signOut}>
              Sign out
            </Button>
          </div>
        </>
      ) : (
        <>
          <div className="who">
            <strong>Browsing as a guest</strong>
            <span>Sign in to chat with owners, write reviews and list a space</span>
          </div>
          <div className="account-actions">
            <Button size="sm" onClick={signIn}>
              Sign in
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
