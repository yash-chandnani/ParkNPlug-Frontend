const DEFAULT_ITEMS = [
  "No commission",
  "Owners list their own spaces",
  "Free for everyone",
  "Parking and EV charging",
  "Owners reply directly",
];

/** Scrolling band. Items are rendered twice for a seamless loop. */
export default function Marquee({ items = DEFAULT_ITEMS }) {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[...items, ...items].map((item, i) => (
          <span key={i}>{item}</span>
        ))}
      </div>
    </div>
  );
}
