/** Toggle chip used by the browse filters. */
export default function Chip({ active = false, onClick, children }) {
  return (
    <button type="button" className={"chip" + (active ? " is-on" : "")} aria-pressed={active} onClick={onClick}>
      {children}
    </button>
  );
}
