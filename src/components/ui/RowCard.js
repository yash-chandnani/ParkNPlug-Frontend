/** Horizontal row used for enquiries and listing submissions. */
export default function RowCard({ title, text, status, date, children }) {
  const label = status || "New";
  return (
    <article className="row-card">
      <div>
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
      <div className="row-meta">
        <span className={"status " + String(label).toLowerCase()}>{label}</span>
        <span className="row-date">{date}</span>
        {children}
      </div>
    </article>
  );
}
