import Button from "@/components/ui/Button";
import SectionHead from "@/components/ui/SectionHead";

const STEPS = [
  { title: "Search your area", text: "Enter a neighbourhood and choose parking or EV charging. Filter by price, amenities and access." },
  { title: "Check and contact", text: "See the price, free spots, photos and what other drivers say. Send the owner an enquiry in one minute." },
  { title: "Meet the owner", text: "The owner replies directly. Agree the time and the spot between you, then park or plug in." },
];

export default function HowItWorks() {
  return (
    <section className="section how" id="how">
      <div className="wrap">
        <SectionHead kicker="How it works" kickerClass="lime-text" title="Three steps. No middleman." titleClass="light">
          <p className="how-note">
            ParkNPlug connects you with the owner. You agree the details together, and nothing is taken from either side.
          </p>
        </SectionHead>
        <ol className="steps">
          {STEPS.map((s, i) => (
            <li className="step" key={s.title} data-reveal="">
              <span className="step-num mono">{String(i + 1).padStart(2, "0")}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
        <Button href="/explore">Find a spot</Button>
      </div>
    </section>
  );
}
