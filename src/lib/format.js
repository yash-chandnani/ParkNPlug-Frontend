export const PARKING_FALLBACK = "https://images.unsplash.com/photo-1590674899484-d5640e854abe?w=900&q=80";
export const EV_FALLBACK = "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=900&q=80";

export const isEv = (space) => space?.kind === "EV charging";

/** Prices are stored in paise. */
export function money(paise) {
  const n = Number(paise || 0) / 100;
  return n.toLocaleString("en-IN", { maximumFractionDigits: 2 });
}

export const priceText = (space) => "₹" + money(space.price);
export const unitText = (space) => (space.unit === "kWh" ? "/ kWh" : "/ hr");
export const spotWord = (space) => (isEv(space) ? "bays" : "spots");

export function photoUrl(value, kind) {
  if (value) return value;
  return kind === "EV charging" ? EV_FALLBACK : PARKING_FALLBACK;
}

/** Images served by the local backend in development skip Next image optimisation. */
export const isLocalImage = (src) => typeof src === "string" && src.startsWith("http://");

export function whenText(value) {
  if (!value) return "";
  const d = new Date(value);
  if (isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

export function reviewsFor(reviews, id) {
  return reviews.filter((r) => r.space === id);
}

export function ratingFor(reviews, id) {
  const rows = reviewsFor(reviews, id);
  if (!rows.length) return { avg: 0, count: 0 };
  const sum = rows.reduce((acc, r) => acc + Number(r.stars || 0), 0);
  return { avg: sum / rows.length, count: rows.length };
}

export function byNewest(rows) {
  return rows.slice().sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
}

export function timeText(value) {
  const d = new Date(value);
  if (isNaN(d.getTime())) return "";
  const today = new Date().toDateString() === d.toDateString();
  return today
    ? d.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" })
    : d.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
}
