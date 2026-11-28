import Link from "next/link";
import Brand from "./Brand";

const COLUMNS = [
  {
    title: "Explore",
    links: [
      { href: "/explore", label: "Find parking" },
      { href: "/ev", label: "EV charging" },
      { href: "/sell", label: "List a space" },
    ],
  },
  {
    title: "Platform",
    links: [
      { href: "/#how", label: "How it works" },
      { href: "/#about", label: "About" },
      { href: "/workspace", label: "My workspace" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <Brand />
          <p>A free community parking and EV charging platform for Ahmedabad. Drivers and owners, talking directly.</p>
        </div>
        {COLUMNS.map((col) => (
          <nav className="footer-col" aria-label={col.title} key={col.title}>
            <h3>{col.title}</h3>
            {col.links.map((l) => (
              <Link key={l.href} href={l.href}>
                {l.label}
              </Link>
            ))}
          </nav>
        ))}
        <div className="footer-col">
          <h3>Preview</h3>
          <p className="tiny">Prototype with sample listings for Ahmedabad. Prices and photos are placeholders.</p>
        </div>
      </div>
      <div className="wrap footer-base">
        <p className="mono">© 2026 ParkNPlug · Ahmedabad, Gujarat</p>
        <p className="mono">No commission · Free for everyone</p>
      </div>
    </footer>
  );
}
