/** The drawn Ahmedabad map background (unchanged from the original). */
export default function MapArt() {
  const label = { fontFamily: "JetBrains Mono, monospace", fontSize: 10, fill: "#6B6B63" };
  return (
    <svg viewBox="0 0 600 480" preserveAspectRatio="none" aria-hidden="true">
      <rect width="600" height="480" fill="#F2F3EA" />
      <g fill="#E9EBE0" stroke="#D3D7C8" strokeWidth="1.4">
        <rect x="24" y="24" width="120" height="86" /><rect x="168" y="24" width="130" height="86" /><rect x="322" y="24" width="130" height="86" /><rect x="476" y="24" width="100" height="86" />
        <rect x="24" y="186" width="120" height="104" /><rect x="168" y="186" width="130" height="104" /><rect x="322" y="186" width="130" height="104" /><rect x="476" y="186" width="100" height="104" />
        <rect x="24" y="330" width="120" height="60" /><rect x="168" y="330" width="130" height="60" /><rect x="322" y="330" width="130" height="60" /><rect x="476" y="330" width="100" height="60" />
      </g>
      <rect x="168" y="330" width="130" height="60" fill="#E4EFC8" stroke="#C9D89D" strokeWidth="1.4" />
      <path d="M470 -20 C440 70 505 130 455 205 C405 280 432 360 365 500" fill="none" stroke="#C9DCDC" strokeWidth="46" />
      <path d="M470 -20 C440 70 505 130 455 205 C405 280 432 360 365 500" fill="none" stroke="#DCEBEB" strokeWidth="34" />
      <path d="M0 160 H600 M0 312 H600 M0 420 H600 M150 0 V480 M300 0 V480 M460 0 V480 M560 0 V480" stroke="#101010" strokeWidth="5" fill="none" />
      <path d="M0 160 H600 M0 312 H600 M150 0 V480 M300 0 V480" stroke="#B7F500" strokeWidth="1.2" strokeDasharray="10 12" fill="none" />
      <text x="18" y="152" {...label}>BODAKDEV</text>
      <text x="322" y="304" {...label}>C.G. ROAD</text>
      <text x="476" y="414" {...label}>LAW GARDEN</text>
      <text x="180" y="366" {...label}>SABARMATI</text>
      <text x="470" y="90" {...label} fill="#8A9388" transform="rotate(78 470 90)">SABARMATI RIVER</text>
    </svg>
  );
}
