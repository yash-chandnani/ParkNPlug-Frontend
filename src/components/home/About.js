const POINTS = [
  "Free to search and free to list.",
  "Owners set their own price and hours.",
  "Reviews from drivers who parked there.",
];

export default function About() {
  return (
    <section className="section about" id="about">
      <div className="wrap about-grid">
        <div data-reveal="">
          <p className="kicker">About ParkNPlug</p>
          <h2 className="h2">A neighbourhood parking network.</h2>
        </div>
        <div data-reveal="">
          <p className="about-lead">Ahmedabad has spare bays and drivers circling the block. ParkNPlug puts them in touch.</p>
          <p>
            Owners list a garage, a basement, a driveway or an EV socket. Drivers find it, read the details and send an
            enquiry. There is no booking fee, no commission and no account needed to look around.
          </p>
          <div className="about-points">
            {POINTS.map((p, i) => (
              <div key={p}>
                <span className="mono">{String(i + 1).padStart(2, "0")}</span>
                <p>{p}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
