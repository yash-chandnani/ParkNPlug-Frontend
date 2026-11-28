import Image from "next/image";
import Button from "@/components/ui/Button";
import TickList from "@/components/ui/TickList";

export default function EvBand() {
  return (
    <section className="section ev-band">
      <div className="wrap ev-grid">
        <div className="ev-art" data-reveal="">
          <Image
            src="https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=1000&q=80"
            alt="An electric car plugged into a charging point"
            width={1000}
            height={750}
            sizes="(max-width: 900px) 100vw, 50vw"
          />
        </div>
        <div className="ev-copy">
          <p className="kicker">EV charging</p>
          <h2 className="h2">Charge while you shop, work or eat.</h2>
          <p>Find AC and DC charging points across the city, check the connector and the power, then plan your stop around it.</p>
          <TickList
            items={["Type 2, CCS2 and CHAdeMO connectors", "AC and DC fast charging", "Live listed bays and prices per kWh"]}
          />
          <Button href="/ev">Find a charger</Button>
        </div>
      </div>
    </section>
  );
}
