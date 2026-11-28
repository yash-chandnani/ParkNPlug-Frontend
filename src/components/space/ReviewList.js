import Stars from "@/components/ui/Stars";

export default function ReviewList({ reviews }) {
  if (!reviews.length) return <p className="review-empty">No reviews yet. Be the first to write one.</p>;
  return reviews.map((r) => (
    <article className="review" key={r.id}>
      <div className="review-head">
        <Stars value={r.stars} />
        <span className="review-author">{r.author || "Driver"}</span>
      </div>
      <p>{r.words}</p>
    </article>
  ));
}
