/** Tab bar. tabs: [{ key, label }] */
export default function Tabs({ tabs, active, onChange, label }) {
  return (
    <div className="tabs" role="tablist" aria-label={label}>
      {tabs.map((t) => {
        const on = t.key === active;
        return (
          <button
            key={t.key}
            className={"tab" + (on ? " is-on" : "")}
            type="button"
            role="tab"
            aria-selected={on}
            onClick={() => onChange(t.key)}
          >
            {t.label}
          </button>
        );
      })}
    </div>
  );
}
