export function StarIcon({ on = true }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="13"
      height="13"
      fill={on ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 2.8l2.8 5.7 6.3.9-4.6 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L2.9 9.4l6.3-.9z" />
    </svg>
  );
}

/** Row of 5 stars, n filled. */
export default function Stars({ value = 0 }) {
  const n = Math.max(0, Math.min(5, Number(value) || 0));
  return (
    <span className="stars" role="img" aria-label={`${n} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <StarIcon key={i} on={i <= n} />
      ))}
    </span>
  );
}
