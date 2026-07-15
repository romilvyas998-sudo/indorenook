import Link from "next/link";
import type { Listing } from "@/data/listings";

export function ListingCard({ listing }: { listing: Listing }) {
  return (
    <Link href={`/listings/${listing.slug}`} className="listing-card">
      <div className="listing-image-wrap">
        <img src={listing.image} alt="" className="listing-image" />
        {listing.verified && <span className="verified-pill">✓ Verified</span>}
        <span className="rating-pill">★ {listing.rating}</span>
      </div>
      <div className="listing-info">
        <div className="listing-topline"><span>{listing.category === "pg" ? "PG / Hostel" : "Tiffin service"}</span><span>{listing.reviewCount} reviews</span></div>
        <h3>{listing.name}</h3>
        <p className="location-line">⌖ {listing.locality} <span>·</span> {listing.nearby}</p>
        <div className="listing-bottom">
          <strong>{listing.priceLabel}</strong>
          <span className="listing-tag">{listing.gender || listing.foodType}</span>
        </div>
      </div>
    </Link>
  );
}
