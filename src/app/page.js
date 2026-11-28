import Hero from "@/components/home/Hero";
import StatStrip from "@/components/home/StatStrip";
import Marquee from "@/components/home/Marquee";
import Featured from "@/components/home/Featured";
import HowItWorks from "@/components/home/HowItWorks";
import EvBand from "@/components/home/EvBand";
import About from "@/components/home/About";
import CtaBand from "@/components/home/CtaBand";
export const dynamic = "force-dynamic";

export default function HomePage() {
  return (
    <section className="view" id="view-home">
      <Hero />
      <StatStrip />
      <Marquee />
      <Featured />
      <HowItWorks />
      <EvBand />
      <About />
      <CtaBand />
    </section>
  );
}
