import Link from "next/link";
import { priceText, unitText } from "@/lib/format";

export default function AiResultCard({ space, onOpen }) {
  return (
    <Link className="ai-result" href={`/space/${space.id}`} onClick={onOpen}>
      <span className="ai-result-top">
        <strong>{space.title}</strong>
        <span className="mono">
          {priceText(space)} {unitText(space)}
        </span>
      </span>
      <span className="mono ai-result-meta">
        {space.kind === "EV charging" ? "EV" : "Parking"} · {space.area} · {space.free} free
        {space.distanceKm != null ? ` · ${space.distanceKm} km` : ""}
      </span>
    </Link>
  );
}
