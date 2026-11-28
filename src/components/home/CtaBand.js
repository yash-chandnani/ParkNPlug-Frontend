import Button from "@/components/ui/Button";

export default function CtaBand() {
  return (
    <section className="cta-band">
      <div className="wrap cta-in">
        <div>
          <p className="kicker">List your space</p>
          <h2 className="h2">Your empty bay is someone&apos;s perfect park.</h2>
        </div>
        <Button variant="dark" href="/sell">
          List a space free
        </Button>
      </div>
    </section>
  );
}
