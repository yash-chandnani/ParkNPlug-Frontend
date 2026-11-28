import Image from "next/image";
import SearchCard from "./SearchCard";

export default function Hero() {
  return (
    <div className="hero">
      <div className="hero-copy">
        <p className="kicker">Parking + EV charging · Ahmedabad</p>
        <h1 className="hero-title" data-reveal="">
          Find your spot.
          <br />
          <span className="lime">Plug into</span>
          <br />
          convenience.
        </h1>
        <p className="hero-lead">
          Park for the hour. Charge for the road ahead. Discover spaces around you and talk to the owner directly.
        </p>
        <SearchCard />
      </div>
      <div className="hero-art">
        <Image
          src="https://images.unsplash.com/photo-1573348722427-f1d6819fdf98?w=1200&q=80"
          alt="A modern covered parking garage with wide bays"
          width={1200}
          height={900}
          sizes="(max-width: 900px) 100vw, 50vw"
          priority
        />
        <div className="hero-stamp" aria-hidden="true">
          Free
          <br />
          to use
          <br />
          always
        </div>
        <div className="hero-tag mono">Covered · 24/7 · EV ready</div>
      </div>
    </div>
  );
}
