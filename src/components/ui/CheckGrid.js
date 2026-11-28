/** Grid of checkboxes. Controlled: values (array) + onChange(newValues). */
export default function CheckGrid({ options, values, onChange, inputClassName }) {
  const toggle = (opt) =>
    onChange(values.includes(opt) ? values.filter((v) => v !== opt) : [...values, opt]);
  return (
    <div className="check-grid">
      {options.map((opt) => (
        <label key={opt}>
          <input
            type="checkbox"
            value={opt}
            className={inputClassName}
            checked={values.includes(opt)}
            onChange={() => toggle(opt)}
          />{" "}
          {opt}
        </label>
      ))}
    </div>
  );
}
