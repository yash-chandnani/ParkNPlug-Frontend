import Button from "@/components/ui/Button";
import { isEv, priceText, spotWord, unitText } from "@/lib/format";

export default function PriceCard({ space, saved, saving, onContact, onSave, onChat, canChat, chatting }) {
  const mapUrl = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(space.address);
  return (
    <aside className="price-card">
      <div className="price-big">
        <strong>{priceText(space)}</strong>
        <span>{unitText(space)}</span>
      </div>
      <div className="free-line">
        <span>
          {space.free} free of {space.spots} {spotWord(space)}
        </span>
        <strong>{isEv(space) ? "EV READY" : "READY NOW"}</strong>
      </div>
      <Button onClick={onContact}>Contact owner</Button>
      {canChat ? (
        <Button variant="outline" onClick={onChat} disabled={chatting}>
          {chatting ? "Opening chat…" : "Chat with owner"}
        </Button>
      ) : null}
      <Button variant="outline" aria-pressed={saved} disabled={saved || saving} onClick={onSave}>
        {saved ? "Saved" : "Save space"}
      </Button>
      <Button variant="outline" href={mapUrl} external>
        View on map
      </Button>
      <p className="price-note">
        A free community platform. No booking fee, no commission. You agree the details with the owner directly.
      </p>
    </aside>
  );
}
