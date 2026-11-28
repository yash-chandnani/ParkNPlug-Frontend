"use client";

import EmptyState from "@/components/ui/EmptyState";
import SpaceGrid from "@/components/space/SpaceGrid";
import { useApp } from "@/context/AppContext";

export default function SavedList() {
  const { saved, spaceById } = useApp();
  const seen = new Set();
  const spaces = saved
    .map((r) => spaceById(r.space))
    .filter((s) => s && !seen.has(s.id) && seen.add(s.id));

  if (!spaces.length) {
    return (
      <EmptyState
        title="No saved spaces yet."
        text="Open a space and press Save space to keep it here."
        href="/explore"
        linkLabel="Find parking"
      />
    );
  }
  return <SpaceGrid spaces={spaces} />;
}
