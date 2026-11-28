/** Kicker + heading row with an optional action on the right. */
export default function SectionHead({ kicker, kickerClass = "", title, titleClass = "", children }) {
  return (
    <div className="section-head">
      <div>
        <p className={["kicker", kickerClass].filter(Boolean).join(" ")}>{kicker}</p>
        <h2 className={["h2", titleClass].filter(Boolean).join(" ")}>{title}</h2>
      </div>
      {children}
    </div>
  );
}
