import SpaceCard from "./SpaceCard";

export default function SpaceGrid({ spaces, highlightId, id }) {
  return (
    <div className="space-grid" id={id} aria-live="polite">
      {spaces.map((s) => (
        <SpaceCard key={s.id} space={s} highlighted={s.id === highlightId} />
      ))}
    </div>
  );
}
