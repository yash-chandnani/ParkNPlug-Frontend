"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Button from "@/components/ui/Button";
import Chip from "@/components/ui/Chip";
import EmptyState from "@/components/ui/EmptyState";
import Field from "@/components/ui/Field";
import SpaceGrid from "@/components/space/SpaceGrid";
import MapPanel from "./MapPanel";
import { useApp } from "@/context/AppContext";
import { filterSpaces, modeConfig } from "@/lib/browse";

/** Shared browse screen for /explore (parking) and /ev (charging). */
export default function BrowseView({ mode = "parking" }) {
  const cfg = modeConfig(mode);
  const params = useSearchParams();
  const { spaces, reviews, loading } = useApp();

  const [where, setWhere] = useState(params.get("where") || "");
  const [filters, setFilters] = useState([]);
  const [sort, setSort] = useState(cfg.defaultSort);
  const [selectedId, setSelectedId] = useState(null);

  // Hero search can push a new ?where= while already on this page.
  useEffect(() => {
    setWhere(params.get("where") || "");
  }, [params]);

  const rows = useMemo(
    () => filterSpaces({ spaces, reviews, mode, where, filters, sort }),
    [spaces, reviews, mode, where, filters, sort]
  );

  useEffect(() => setSelectedId(null), [where, filters, sort]);

  const toggleFilter = (key) =>
    setFilters((f) => (f.includes(key) ? f.filter((k) => k !== key) : [...f, key]));

  const clear = () => {
    setFilters([]);
    setWhere("");
  };

  const noData = !loading && spaces.length === 0;

  return (
    <section className="view" id="view-browse">
      <div className="browse-hero">
        <div className="wrap">
          <p className="crumb mono">{cfg.crumb}</p>
          <div className="browse-title-row">
            <h1>{cfg.title}</h1>
            <p className="mono found">
              {loading ? "Loading spaces" : `${rows.length} ${rows.length === 1 ? "space found" : "spaces found"}`}
            </p>
          </div>
          <p className="browse-sub">{cfg.sub}</p>
        </div>
      </div>
      <div className="wrap browse-body">
        <div className="browse-tools">
          <Field label="Where" className="where-field">
            <input type="search" placeholder="Area or address" autoComplete="off" value={where} onChange={(e) => setWhere(e.target.value)} />
          </Field>
          <div className="chips" role="group" aria-label="Filters">
            {cfg.filters.map((f) => (
              <Chip key={f.key} active={filters.includes(f.key)} onClick={() => toggleFilter(f.key)}>
                {f.label}
              </Chip>
            ))}
          </div>
          <Field label="Sort" className="sort-field">
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              {cfg.sorts.map((s) => (
                <option key={s.key} value={s.key}>
                  {s.label}
                </option>
              ))}
            </select>
          </Field>
        </div>
        <div className="browse-grid">
          <div className="results">
            <SpaceGrid id="browse-list" spaces={rows} highlightId={selectedId} />
            {loading || noData ? (
              <EmptyState title="Spaces are loading." text="If nothing appears, refresh the page." />
            ) : (
              <EmptyState
                hidden={rows.length > 0}
                title="No spaces match those filters."
                text="Try a wider area or clear a filter."
                action={
                  <Button variant="outline" onClick={clear}>
                    Clear filters
                  </Button>
                }
              />
            )}
          </div>
          <MapPanel spaces={rows} label={cfg.mapLabel} selectedId={selectedId} onSelect={setSelectedId} />
        </div>
      </div>
    </section>
  );
}
