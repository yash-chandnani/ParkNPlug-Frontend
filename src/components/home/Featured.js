"use client";

import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import SectionHead from "@/components/ui/SectionHead";
import SpaceGrid from "@/components/space/SpaceGrid";
import { useApp } from "@/context/AppContext";

const PICKS = ["Marina Bay Garage", "Sabarmati EV Hub", "C.G. Road Open Lot"];

export default function Featured() {
  const { spaces } = useApp();

  const chosen = PICKS.map((t) => spaces.find((s) => s.title === t)).filter(Boolean);
  spaces.forEach((s) => {
    if (chosen.length < 3 && !chosen.includes(s)) chosen.push(s);
  });

  return (
    <section className="section" id="featured">
      <div className="wrap">
        <SectionHead kicker="Featured spots near you" title="Spaces ready right now.">
          <Button variant="outline" href="/explore">
            View all spots &gt;
          </Button>
        </SectionHead>
        {spaces.length ? (
          <SpaceGrid id="featured-grid" spaces={chosen.slice(0, 3)} />
        ) : (
          <div className="space-grid" id="featured-grid" aria-live="polite">
            <EmptyState title="Spaces are loading." text="If nothing appears, refresh the page." href="/explore" linkLabel="Open find parking" />
          </div>
        )}
      </div>
    </section>
  );
}
