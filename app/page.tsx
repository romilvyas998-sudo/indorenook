import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SearchBox } from "@/components/search-box";
import { ListingCard } from "@/components/listing-card";
import { listings } from "@/data/listings";

const areas = ["Vijay Nagar", "Bhawarkua", "Palasia", "Rau", "Scheme 54", "Bengali Square"];

export default function Home() {
  const featured = listings.filter((listing) => listing.featured).slice(0, 4);
  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero">
          <div className="shell hero-grid">
            <div className="hero-copy">
              <span className="eyebrow"><span className="live-dot" /> Made for Indore</span>
              <h1>The local search,<br /><em>made simpler.</em></h1>
              <p>Good stays, everyday meals, and helpful local services — all in one friendly place.</p>
              <SearchBox />
              <div className="popular-searches"><span>Popular:</span><Link href="/listings?category=pg&area=Vijay%20Nagar">PGs in Vijay Nagar</Link><Link href="/listings?category=tiffin">Home-style tiffins</Link></div>
            </div>
            <div className="hero-visual" aria-hidden="true">
              <div className="sun-shape" />
              <div className="visual-window"><span>⌂</span><i /><i /><i /></div>
              <div className="visual-card card-one"><span>★ 4.8</span><b>Places locals like</b></div>
              <div className="visual-card card-two"><span>⌖</span><b>Right around the corner</b></div>
              <div className="leaf leaf-a">❋</div><div className="leaf leaf-b">✦</div>
            </div>
          </div>
        </section>

        <section className="section shell categories-section">
          <div className="section-heading"><div><span className="eyebrow">Start exploring</span><h2>What are you looking for?</h2></div><p>Small decisions deserve good information. Start with what matters most today.</p></div>
          <div className="category-grid">
            <Link className="category-tile pg-tile" href="/listings?category=pg"><div className="tile-icon">⌂</div><div><span>STAYS</span><h3>PGs & hostels</h3><p>Compare rooms, amenities, and areas.</p></div><b>Explore <i>→</i></b></Link>
            <Link className="category-tile food-tile" href="/listings?category=tiffin"><div className="tile-icon">♨</div><div><span>FOOD</span><h3>Tiffin services</h3><p>Find everyday food that feels familiar.</p></div><b>Explore <i>→</i></b></Link>
            <div className="category-tile soon-tile"><div className="tile-icon">✎</div><div><span>LEARNING</span><h3>Tuition centers</h3><p>For the next chapter, coming soon.</p></div><b>Coming soon</b></div>
          </div>
        </section>

        <section className="area-strip"><div className="shell area-inner"><span>Browse by area</span><div>{areas.map((area) => <Link key={area} href={`/listings?area=${encodeURIComponent(area.replace("Scheme 54", "Scheme No. 54"))}`}>{area} <i>→</i></Link>)}</div></div></section>

        <section className="section shell featured-section">
          <div className="section-heading"><div><span className="eyebrow">A good place to start</span><h2>Popular around town</h2></div><Link href="/listings" className="text-link">See all listings <span>→</span></Link></div>
          <div className="listing-grid">{featured.map((listing) => <ListingCard key={listing.id} listing={listing} />)}</div>
          <p className="sample-note">Demo directory content for the MVP. Verify business details before publishing publicly.</p>
        </section>

        <section id="how-it-works" className="how-section"><div className="shell"><div className="how-heading"><span className="eyebrow">Built to feel easy</span><h2>A little local help<br />goes a long way.</h2></div><div className="steps"><article><span>01</span><h3>Search your way</h3><p>Choose a category, area, or whatever you already know.</p></article><article><span>02</span><h3>Compare with clarity</h3><p>See the essentials upfront: price, ratings, and what’s included.</p></article><article><span>03</span><h3>Reach out directly</h3><p>Call or WhatsApp the business when you are ready.</p></article></div></div></section>

        <section className="shell provider-cta"><div><span className="eyebrow">Are you a local provider?</span><h2>Put your service<br /><em>on the map.</em></h2><p>Joining IndoreNook is free for early businesses. We review every listing before it goes live.</p><Link href="/add-business" className="button button-dark">Add your business <span>→</span></Link></div><div className="provider-stamp"><span>✦</span><b>Local is<br />powerful.</b><small>INDORE, MP</small></div></section>
      </main>
      <SiteFooter />
    </>
  );
}
