"use client";

import { useEffect, useState } from "react";
import Button from "@/components/ui/Button";
import MapArt from "./MapArt";
import { project } from "@/lib/browse";
import { isEv, money, priceText, unitText } from "@/lib/format";

/** Map with price markers, zoom and a popup for the selected space. */
export default function MapPanel({ spaces, label, selectedId, onSelect }) {
  const [zoom, setZoom] = useState(1);
  const selected = spaces.find((s) => s.id === selectedId);

  // Reset zoom when the mode (label) changes, like the original.
  useEffect(() => setZoom(1), [label]);

  return (
    <aside className="map-shell" aria-label="Map of listed spaces">
      <div className="map-head mono">
        <span>{label}</span>
        <span>{spaces.length} ON MAP</span>
      </div>
      <div className="map">
        <div className="map-layer" style={{ transform: `scale(${zoom})` }}>
          <MapArt />
          <div id="map-markers">
            {spaces.map((s) => {
              const p = project(s);
              return (
                <button
                  key={s.id}
                  type="button"
                  className={"marker" + (s.id === selectedId ? " is-on" : "")}
                  style={{ left: `${p.x.toFixed(1)}%`, top: `${p.y.toFixed(1)}%` }}
                  aria-label={`${s.title}, ${priceText(s)} ${unitText(s)}`}
                  onClick={() => onSelect(s.id)}
                >
                  ₹{money(s.price)}
                </button>
              );
            })}
          </div>
        </div>
        <div className="map-zoom">
          <button type="button" aria-label="Zoom in" onClick={() => setZoom((z) => Math.min(1.8, Math.round((z + 0.2) * 10) / 10))}>
            +
          </button>
          <button type="button" aria-label="Zoom out" onClick={() => setZoom((z) => Math.max(1, Math.round((z - 0.2) * 10) / 10))}>
            −
          </button>
        </div>
        <p className="map-legend mono">● listed space · click a marker</p>
      </div>
      <div className="map-popup" hidden={!selected}>
        {selected ? (
          <>
            <div>
              <p>
                {isEv(selected) ? "EV CHARGING" : "PARKING"} · {selected.area}
              </p>
              <h3>{selected.title}</h3>
              <p>
                {priceText(selected)} {unitText(selected)} · {selected.free} free
              </p>
            </div>
            <Button size="sm" href={`/space/${selected.id}`}>
              View details
            </Button>
          </>
        ) : null}
      </div>
    </aside>
  );
}
