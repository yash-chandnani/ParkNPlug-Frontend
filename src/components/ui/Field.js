/** Labelled form field using the original .field markup. */
export default function Field({ label, labelId, mono = true, className = "", children }) {
  return (
    <label className={["field", className].filter(Boolean).join(" ")}>
      <span className={mono ? "mono" : undefined} id={labelId}>
        {label}
      </span>
      {children}
    </label>
  );
}
