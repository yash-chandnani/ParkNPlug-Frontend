"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import * as api from "@/services/api";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import Amenities from "./Amenities";
import EnquiryForm from "./EnquiryForm";
import Gallery from "./Gallery";
import HostCard from "./HostCard";
import PriceCard from "./PriceCard";
import ReviewForm from "./ReviewForm";
import ReviewList from "./ReviewList";
import { useApp } from "@/context/AppContext";
import { useToast } from "@/context/ToastContext";
import { isEv, photoUrl, ratingFor, reviewsFor } from "@/lib/format";

const EXTRA_IMAGES = {
  ev: [
    "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=900&q=80",
    "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=900&q=80",
  ],
  parking: [
    "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?w=900&q=80",
    "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=900&q=80",
  ],
};

function galleryImages(space) {
  const main = photoUrl(space.photo, space.kind);
  return [main, ...EXTRA_IMAGES[isEv(space) ? "ev" : "parking"].filter((u) => u !== main)];
}

function amenityList(space) {
  const list = [...(space.features || [])];
  if (space.power) list.push(space.power);
  (space.connector || []).forEach((c) => !list.includes(c) && list.push(c));
  return list;
}

export default function SpaceDetail({ id }) {
  const { loading, spaceById, reviews, user, isSaved, saveSpace, requireVerified, signIn } = useApp();
  const toast = useToast();
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [chatting, setChatting] = useState(false);
  const enquiryRef = useRef(null);
  const nameRef = useRef(null);

  const space = spaceById(id);

  if (loading) {
    return <EmptyState title="Spaces are loading." text="If nothing appears, refresh the page." />;
  }
  if (!space) {
    return (
      <>
        <Link className="back-link" href="/explore">
          Back to spaces
        </Link>
        <EmptyState
          title="This space is not here."
          text="It may have been removed. Browse the other spaces in Ahmedabad."
          href="/explore"
          linkLabel="Find parking"
        />
      </>
    );
  }

  const rating = ratingFor(reviews, id);
  const spaceReviews = reviewsFor(reviews, id);
  const saved = isSaved(id);
  const ratingLine = rating.count
    ? `${rating.avg.toFixed(1)} rating · ${rating.count} ${rating.count === 1 ? "review" : "reviews"}`
    : "New listing";

  const contact = () => {
    enquiryRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => nameRef.current?.focus({ preventScroll: true }), 350);
  };

  const share = () => {
    const url = window.location.href;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard
        .writeText(url)
        .then(() => toast("Link copied."))
        .catch(() => toast("Use the browser address to share this space."));
    } else {
      toast("Use the browser address to share this space.");
    }
  };

  const chatWithOwner = async () => {
    if (!requireVerified("Sign in to chat with the owner.")) return;
    setChatting(true);
    try {
      const conv = await api.chat.start(id);
      router.push(`/messages?c=${conv.id}`);
    } catch (err) {
      toast(err.message);
      setChatting(false);
    }
  };

  const save = async () => {
    if (saved) return;
    if (!user) {
      toast("Sign in to save spaces.");
      signIn();
      return;
    }
    setSaving(true);
    try {
      await saveSpace(id);
      toast("Saved to your workspace.");
    } catch (err) {
      toast(err.message || "Something went wrong. Try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <Link className="back-link" href={isEv(space) ? "/ev" : "/explore"}>
        Back to spaces
      </Link>
      <div className="detail-head">
        <div>
          <p className="crumb">Find parking / Ahmedabad / {space.title}</p>
          <h1>{space.title}</h1>
          <p className="detail-meta">
            {space.area} · {ratingLine}
          </p>
        </div>
        <div className="detail-actions">
          <Button variant="outline" size="sm" onClick={share}>
            Share
          </Button>
        </div>
      </div>

      <div className="detail-grid">
        <Gallery images={galleryImages(space)} title={space.title} />
        <PriceCard
          space={space}
          saved={saved}
          saving={saving}
          onContact={contact}
          onSave={save}
          onChat={chatWithOwner}
          chatting={chatting}
          canChat={Boolean(space.ownerId) && space.ownerId !== user?.id}
        />
      </div>

      <div className="detail-body">
        <div>
          <section className="detail-section">
            <h2>About this space</h2>
            <p>{space.description || "The owner has not added a description yet. Send an enquiry for the details."}</p>
          </section>
          <section className="detail-section">
            <h2>Services and safety</h2>
            <Amenities items={amenityList(space)} />
          </section>
          <section className="detail-section" id="reviews">
            <h2>Reviews{rating.count ? ` · ${rating.count}` : ""}</h2>
            <ReviewList reviews={spaceReviews} />
            <ReviewForm key={user ? user.id : "guest"} spaceId={id} />
          </section>
        </div>
        <div>
          <HostCard host={space.host} />
          <EnquiryForm key={user ? user.id : "guest"} ref={enquiryRef} nameRef={nameRef} spaceId={id} />
        </div>
      </div>
    </>
  );
}
