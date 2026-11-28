export default function TickList({ items, light = false }) {
  return (
    <ul className={"tick-list" + (light ? " light" : "")}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
