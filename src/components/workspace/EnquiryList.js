"use client";

import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import RowCard from "@/components/ui/RowCard";
import { useApp } from "@/context/AppContext";
import { byNewest, whenText } from "@/lib/format";

export default function EnquiryList() {
  const { enquiries, spaceById } = useApp();
  const rows = byNewest(enquiries);
  if (!rows.length) {
    return (
      <EmptyState
        title="No enquiries yet."
        text="Open a space and press Contact owner to reach its owner."
        href="/explore"
        linkLabel="Find a space"
      />
    );
  }
  return rows.map((r) => {
    const s = spaceById(r.space);
    return (
      <RowCard key={r.id} title={s ? s.title : "A listed space"} text={r.note || "No note added."} status={r.status} date={whenText(r.createdAt)}>
        {s ? (
          <Button variant="outline" size="sm" href={`/space/${s.id}`}>
            Open
          </Button>
        ) : null}
      </RowCard>
    );
  });
}
