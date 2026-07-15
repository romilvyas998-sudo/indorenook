import { notFound } from "next/navigation";
import Link from "next/link";
import { ListingDetail } from "@/components/listing-detail";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getListing, listings } from "@/data/listings";

export function generateStaticParams() { return listings.map((listing) => ({ slug: listing.slug })); }

export default async function ListingPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const listing = getListing(slug);
  if (!listing) notFound();
  return <><SiteHeader /><main className="detail-page"><div className="shell breadcrumbs detail-breadcrumbs"><Link href="/">Home</Link><span>/</span><Link href={`/listings?category=${listing.category}`}>{listing.category === "pg" ? "PGs & hostels" : "Tiffin services"}</Link><span>/</span><b>{listing.name}</b></div><div className="shell"><ListingDetail listing={listing} /></div></main><SiteFooter /></>;
}
