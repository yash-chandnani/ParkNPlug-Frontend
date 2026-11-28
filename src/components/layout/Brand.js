import Link from "next/link";

export function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 7V3m6 4V3M7 7h10v4a5 5 0 0 1-10 0V7Z" />
        <path d="M12 16v5" />
      </svg>
    </span>
  );
}

export default function Brand() {
  return (
    <Link className="brand" href="/" aria-label="ParkNPlug home">
      <BrandMark />
      <span className="brand-name">ParkNPlug</span>
    </Link>
  );
}
