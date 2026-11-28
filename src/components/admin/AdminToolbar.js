/** Filter row for admin lists: optional status select and search box. */
export default function AdminToolbar({ statuses, status, onStatus, search, onSearch, children }) {
  return (
    <div className="admin-toolbar">
      {statuses ? (
        <label className="field">
          <span className="mono">Status</span>
          <select value={status} onChange={(e) => onStatus(e.target.value)}>
            <option value="">All</option>
            {statuses.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
      ) : null}
      {onSearch ? (
        <label className="field">
          <span className="mono">Search</span>
          <input type="search" value={search} onChange={(e) => onSearch(e.target.value)} placeholder="Name, title or area" />
        </label>
      ) : null}
      {children}
    </div>
  );
}
