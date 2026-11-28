"use client";

import Image from "next/image";
import Link from "next/link";
import { StarIcon } from "@/components/ui/Stars";
import { useApp } from "@/context/AppContext";
import { isEv, isLocalImage, photoUrl, priceText, ratingFor, unitText } from "@/lib/format";

function featureLine(space) {
  const list = isEv(space)
    ? [space.power, ...(space.connector || []), ...(space.features || [])]
    : [...(space.features || [])];
  return list.filter((f, i) => f && list.indexOf(f) === i).slice(0, 3).join(" · ");
}

/** Listing card used on home, browse and workspace. */
export default function SpaceCard({ space, highlighted = false }) {
  const { reviews } = useApp();
  const rating = ratingFor(reviews, space.id);

  return (
    <article
      className="space-card"
      data-id={space.id}
      style={highlighted ? { outline: "3px solid #91C400", outlineOffset: "2px" } : undefined}
    >
      <Link className="card-link" href={`/space/${space.id}`}>
        <div className="card-media">
          <Image
            src={photoUrl(space.photo, space.kind)}
            alt={`${space.title} in ${space.area}`}
            width={900}
            height={675}
            sizes="(max-width: 700px) 100vw, 420px"
            unoptimized={isLocalImage(photoUrl(space.photo, space.kind))}
          />
          <span className="badge kind">{isEv(space) ? "EV" : "PARKING"}</span>
          <span className="badge free">{space.free} FREE</span>
        </div>
        <div className="card-body">
          <div className="card-top">
            <h3>{space.title}</h3>
            {rating.count ? (
              <span className="rating">
                <span className="star">
                  <StarIcon on />
                </span>{" "}
                {rating.avg.toFixed(1)}
              </span>
            ) : (
              <span className="rating">NEW</span>
            )}
          </div>
          <p className="area">{space.area} · Ahmedabad</p>
          <p className="feat">{featureLine(space)}</p>
          <div className="card-foot">
            <span className="price">
              {priceText(space)}
              <small> {unitText(space)}</small>
            </span>
            <span className="go">VIEW &gt;</span>
          </div>
        </div>
      </Link>
    </article>
  );
}
