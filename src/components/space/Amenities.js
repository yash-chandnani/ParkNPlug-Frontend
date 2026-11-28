export default function Amenities({ items }) {
  return (
    <div className="amenities">
      {items.map((a) => (
        <span className="amenity" key={a}>
          {a}
        </span>
      ))}
    </div>
  );
}
