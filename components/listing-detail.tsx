"use client";

import { useState } from "react";
import type { Listing } from "@/data/listings";

type Review = { name: string; rating: number; text: string; when: string };
const initialReviews: Review[] = [
  { name: "Ananya M.", rating: 5, text: "The details here helped me shortlist quickly. Please confirm directly before booking, as availability changes often.", when: "2 weeks ago" },
  { name: "Rohit S.", rating: 4, text: "Convenient area and a straightforward experience. Worth asking about the current plan and timings.", when: "1 month ago" },
];

export function ListingDetail({ listing }: { listing: Listing }) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [reviews, setReviews] = useState(initialReviews);
  const [showForm, setShowForm] = useState(false);
  const [sent, setSent] = useState(false);
  const [rating, setRating] = useState(5);
  const [text, setText] = useState("");
  const [name, setName] = useState("");
  const submitReview = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!text.trim()) return;
    await fetch("/api/reviews", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ listingId: listing.id, name, rating, text }) });
    setReviews([{ name: name || "A local user", rating, text, when: "Just now" }, ...reviews]); setText(""); setName(""); setSent(true); setShowForm(false);
  };
  return <>
    <section className="photo-gallery"><div className="main-photo"><img src={listing.gallery[selectedImage]} alt={`${listing.name} preview`} /><button className="gallery-count">▧ {listing.gallery.length} photos</button></div><div className="thumbs">{listing.gallery.map((image, index) => <button key={image} onClick={() => setSelectedImage(index)} className={selectedImage === index ? "selected" : ""}><img src={image} alt="" /></button>)}</div></section>
    <div className="detail-layout"><article className="detail-main"><div className="detail-overline"><span>{listing.category === "pg" ? "PG / HOSTEL" : "TIFFIN SERVICE"}</span>{listing.verified && <b>✓ Verified listing</b>}</div><h1>{listing.name}</h1><p className="detail-location">⌖ {listing.address}</p><div className="detail-rating"><strong>★ {listing.rating}</strong><span>{listing.reviewCount + reviews.length} reviews</span><span>·</span><span>{listing.gender || listing.foodType}</span></div><hr />
      <section className="detail-section"><h2>About this {listing.category === "pg" ? "place" : "service"}</h2><p>{listing.description}</p><div className="amenities">{listing.amenities.map((item, index) => <span key={item}><i>{["⌁", "◒", "□", "✦"][index]}</i>{item}</span>)}</div></section>
      <section className="detail-section map-section"><div className="section-title-row"><div><h2>Location</h2><p>{listing.address}</p></div><a target="_blank" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(listing.address)}`}>Open in Maps ↗</a></div><a target="_blank" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(listing.address)}`} className="map-card"><span className="map-grid" /><span className="map-pin">⌖</span><b>{listing.locality}</b><small>View directions</small></a></section>
      <section className="detail-section reviews-section"><div className="section-title-row"><div><h2>Reviews</h2><p>Feedback from people who explored this listing.</p></div><button className="text-link button-reset" onClick={() => { setShowForm(!showForm); setSent(false); }}>Write a review <span>→</span></button></div>{sent && <div className="success-inline">Thanks — your review has been added to this session.</div>}{showForm && <form className="review-form" onSubmit={submitReview}><input value={name} onChange={(event) => setName(event.target.value)} placeholder="Your first name (optional)" /><div className="star-picker" aria-label="Choose a rating">{[1,2,3,4,5].map((number) => <button type="button" onClick={() => setRating(number)} className={number <= rating ? "lit" : ""} key={number}>★</button>)}</div><textarea required value={text} onChange={(event) => setText(event.target.value)} placeholder="Share something helpful for the next person..." rows={3} /><button className="button">Post review</button></form>}<div className="reviews">{reviews.map((review, index) => <article key={`${review.name}-${index}`} className="review"><div className="review-avatar">{review.name[0]}</div><div><div className="review-head"><strong>{review.name}</strong><span>{"★".repeat(review.rating)}<i>{"★".repeat(5-review.rating)}</i></span></div><p>{review.text}</p><small>{review.when}</small></div></article>)}</div></section>
    </article>
    <aside className="contact-card"><div><span className="contact-label">Starting from</span><strong>{listing.priceLabel}</strong><p>Final price may vary by room, plan, and availability.</p></div><a className="button contact-button" href={`tel:${listing.phone.replace(/\s/g, "")}`}>Call to enquire <span>↗</span></a><a className="whatsapp-button" target="_blank" href={`https://wa.me/${listing.whatsapp}?text=${encodeURIComponent(`Hi, I found ${listing.name} on IndoreNook. I'd like to know more.`)}`}>◉ WhatsApp <span>↗</span></a><small>Contact details are shared directly with the provider.</small></aside>
  </div>
  </>;
}
