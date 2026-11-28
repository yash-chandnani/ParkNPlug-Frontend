import Button from "@/components/ui/Button";
import SectionHead from "@/components/ui/SectionHead";
import TickList from "@/components/ui/TickList";
import SubmissionList from "@/components/workspace/SubmissionList";
import SellForm from "./SellForm";

export default function SellView() {
  return (
    <section className="view" id="view-sell">
      <div className="sell-hero">
        <div className="sell-copy">
          <p className="kicker lime-text">List your space</p>
          <h1 className="hero-title sm">
            Your empty bay is
            <br />
            someone&apos;s <span className="lime">perfect park.</span>
          </h1>
          <p className="hero-lead">
            A garage, a basement, a driveway or an EV socket. Set your price, choose the details and tell drivers what they need to know.
          </p>
          <TickList light items={["Free to list, no commission", "You set the price and the hours", "Enquiries come straight from drivers"]} />
        </div>
        <div className="sell-form-wrap">
          <SellForm />
        </div>
      </div>
      <div className="wrap section sell-mine">
        <SectionHead kicker="Your listing requests" title="Submitted spaces.">
          <Button variant="outline" href="/workspace">
            Open workspace &gt;
          </Button>
        </SectionHead>
        <div>
          <SubmissionList
            empty={{ title: "No listing requests yet.", text: "Fill the form above and your space will be reviewed before it appears in search." }}
          />
        </div>
      </div>
    </section>
  );
}
