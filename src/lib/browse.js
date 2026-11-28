import { ratingFor } from "./format";

/** Settings for the two browse modes (parking / EV). */
export function modeConfig(mode) {
  const ev = mode === "ev";
  return {
    ev,
    title: ev ? "EV charging near you" : "Parking in Ahmedabad",
    crumb: ev ? "Home / EV charging" : "Home / Find parking",
    sub: ev
      ? "Every charger below is listed by its owner. Check the connector, the power and the price, then send an enquiry."
      : "Every space below is listed by its owner. Read the details, then send an enquiry.",
    filters: ev
      ? [
          { key: "CCS2", label: "CCS2" },
          { key: "Type 2", label: "Type 2" },
          { key: "DC fast", label: "DC fast" },
          { key: "Available now", label: "Available now" },
        ]
      : [
          { key: "Covered", label: "Covered" },
          { key: "24/7 access", label: "24/7" },
          { key: "Under ₹100", label: "Under ₹100" },
        ],
    sorts: ev
      ? [
          { key: "fastest", label: "Fastest" },
          { key: "price-asc", label: "Price low to high" },
          { key: "rating", label: "Top rated" },
        ]
      : [
          { key: "recommended", label: "Recommended" },
          { key: "price-asc", label: "Price low to high" },
          { key: "price-desc", label: "Price high to low" },
          { key: "rating", label: "Top rated" },
        ],
    defaultSort: ev ? "fastest" : "recommended",
    mapLabel: ev ? "EV MAP" : "PARKING MAP",
  };
}

function matchesFilters(space, filters) {
  const feats = space.features || [];
  return filters.every((f) => {
    if (f === "CCS2" || f === "Type 2") return (space.connector || []).includes(f);
    if (f === "DC fast") return Number(space.power_kw) >= 50;
    if (f === "Available now") return Number(space.free) > 0;
    if (f === "Covered") return feats.includes("Covered") || feats.includes("Basement");
    if (f === "24/7 access") return feats.includes("24/7 access");
    if (f === "Under ₹100") return Number(space.price) < 10000;
    return true;
  });
}

export function filterSpaces({ spaces, reviews, mode, where, filters, sort }) {
  const ev = mode === "ev";
  const q = where.trim().toLowerCase();
  const rows = spaces.filter((s) => {
    if (ev ? s.kind !== "EV charging" : s.kind !== "Parking") return false;
    if (!matchesFilters(s, filters)) return false;
    if (q && !`${s.title} ${s.area} ${s.address}`.toLowerCase().includes(q)) return false;
    return true;
  });
  if (sort === "price-asc") rows.sort((a, b) => a.price - b.price);
  else if (sort === "price-desc") rows.sort((a, b) => b.price - a.price);
  else if (sort === "rating") rows.sort((a, b) => ratingFor(reviews, b.id).avg - ratingFor(reviews, a.id).avg);
  else if (sort === "fastest") rows.sort((a, b) => (Number(b.power_kw) || 0) - (Number(a.power_kw) || 0));
  return rows;
}

/** Projects lat/lng onto the drawn map (percent). */
export function project(space) {
  const x = ((Number(space.lng) - 72.495) / 0.11) * 100;
  const y = ((23.07 - Number(space.lat)) / 0.08) * 100;
  return { x: Math.max(5, Math.min(95, x)), y: Math.max(5, Math.min(95, y)) };
}
