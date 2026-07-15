"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useMemo, useState } from "react";
import { ListingCard } from "@/components/listing-card";
import { SearchBox } from "@/components/search-box";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { listings, localities, type Category } from "@/data/listings";

type PriceFilter = "all" | "under-2500" | "under-7000" | "under-9000";

function ListingsContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") as Category | null;
  const [category, setCategory] = useState<Category | "all">(initialCategory === "pg" || initialCategory === "tiffin" ? initialCategory : "all");
  const [area, setArea] = useState(searchParams.get("area") || "All areas");
  const [price, setPrice] = useState<PriceFilter>("all");
  const [rating, setRating] = useState("all");
  const [preference, setPreference] = useState("all");
  const [sort, setSort] = useState("recommended");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const query = searchParams.get("search")?.toLowerCase().trim() || "";

  const results = useMemo(() => {
    const filtered = listings.filter((item) => {
      const matchesSearch = !query || [item.name, item.locality, item.nearby, item.category].join(" ").toLowerCase().includes(query);
      const matchesCategory = category === "all" || item.category === category;
      const matchesArea = area === "All areas" || item.locality === area;
      const limit = price === "under-2500" ? 2500 : price === "under-7000" ? 7000 : price === "under-9000" ? 9000 : Infinity;
      const matchesRating = rating === "all" || item.rating >= Number(rating);
      const matchesPreference = preference === "all" || item.gender === preference || item.foodType === preference;
      return matchesSearch && matchesCategory && matchesArea && item.price <= limit && matchesRating && matchesPreference;
    });
    return [...filtered].sort((a, b) => sort === "price-low" ? a.price - b.price : sort === "rating" ? b.rating - a.rating : Number(Boolean(b.featured)) - Number(Boolean(a.featured)) || b.rating - a.rating);
  }, [area, category, preference, price, query, rating, sort]);

  const reset = () => { setCategory("all"); setArea("All areas"); setPrice("all"); setRating("all"); setPreference("all"); };
  const showPgs = category === "pg" || (category === "all" && results.some((item) => item.category === "pg"));
  const showTiffins = category === "tiffin" || (category === "all" && results.some((item) => item.category === "tiffin"));

  return <><SiteHeader /><main className="listing-page">
    <section className="list-hero"><div className="shell"><div className="breadcrumbs"><Link href="/">Home</Link> <span>/</span> Explore</div><div className="list-heading"><div><span className="eyebrow">LOCAL SERVICES IN INDORE</span><h1>{query ? `Results for “${searchParams.get("search")}”` : category === "pg" ? "PGs & hostels" : category === "tiffin" ? "Tiffin services" : "Find your everyday essentials"}</h1></div><SearchBox compact /></div></div></section>
    <div className="shell explore-layout">
      <aside className={`filters ${filtersOpen ? "filters-open" : ""}`} aria-label="Filters">
        <div className="filter-header"><strong>Filters</strong><button onClick={reset}>Reset all</button><button className="close-filter" onClick={() => setFiltersOpen(false)}>×</button></div>
        <fieldset><legend>Category</legend><div className="filter-options segmented"><button className={category === "all" ? "selected" : ""} onClick={() => setCategory("all")}>All</button><button className={category === "pg" ? "selected" : ""} onClick={() => setCategory("pg")}>PGs</button><button className={category === "tiffin" ? "selected" : ""} onClick={() => setCategory("tiffin")}>Tiffins</button></div></fieldset>
        <fieldset><legend>Area / locality</legend><select value={area} onChange={(event) => setArea(event.target.value)}>{localities.map((option) => <option key={option}>{option}</option>)}</select></fieldset>
        <fieldset><legend>Monthly budget</legend><div className="radio-options">{([['all', 'Any budget'], ['under-2500', 'Under ₹2,500'], ['under-7000', 'Under ₹7,000'], ['under-9000', 'Under ₹9,000']] as const).map(([value, label]) => <label key={value}><input type="radio" name="price" checked={price === value} onChange={() => setPrice(value)} /> <span>{label}</span></label>)}</div></fieldset>
        <fieldset><legend>Rating</legend><div className="radio-options">{([['all', 'Any rating'], ['4', '★ 4.0 & up'], ['4.5', '★ 4.5 & up']] as const).map(([value, label]) => <label key={value}><input type="radio" name="rating" checked={rating === value} onChange={() => setRating(value)} /> <span>{label}</span></label>)}</div></fieldset>
        {(showPgs || showTiffins) && <fieldset><legend>{category === "tiffin" ? "Food preference" : category === "pg" ? "Who it’s for" : "Preference"}</legend><div className="radio-options">{([['all', 'Any'], ...(category !== "tiffin" ? [['Girls', 'Girls'], ['Boys', 'Boys'], ['Co-ed', 'Co-ed']] : [['Veg', 'Veg'], ['Veg & non-veg', 'Veg & non-veg']])] as string[][]).map(([value, label]) => <label key={value}><input type="radio" name="preference" checked={preference === value} onChange={() => setPreference(value)} /> <span>{label}</span></label>)}</div></fieldset>}
        <button className="button apply-button" onClick={() => setFiltersOpen(false)}>Show {results.length} results</button>
      </aside>
      <section className="results-area"><div className="results-toolbar"><div><button className="filter-toggle" onClick={() => setFiltersOpen(true)}>☷ Filters</button><span className="results-count">{results.length} places to explore</span></div><label>Sort by <select value={sort} onChange={(event) => setSort(event.target.value)}><option value="recommended">Recommended</option><option value="rating">Top rated</option><option value="price-low">Price: low to high</option></select></label></div>
        <div className="quick-pills"><button className={category === "pg" ? "active" : ""} onClick={() => setCategory("pg")}>⌂ PGs & hostels</button><button className={category === "tiffin" ? "active" : ""} onClick={() => setCategory("tiffin")}>♨ Tiffin services</button></div>
        {results.length ? <div className="listing-grid results-grid">{results.map((listing) => <ListingCard key={listing.id} listing={listing} />)}</div> : <div className="empty-state"><span>⌕</span><h2>Nothing quite fits yet</h2><p>Try changing an area, budget, or category.</p><button className="button" onClick={reset}>Clear filters</button></div>}
        <p className="sample-note">Demo directory content for the MVP. Verify business details before publishing publicly.</p>
      </section>
    </div>
  </main><SiteFooter /></>;
}

export default function ListingsPage() {
  return <Suspense fallback={<main className="listing-page"><section className="list-hero"><div className="shell"><span className="eyebrow">LOCAL SERVICES IN INDORE</span><h1>Find your everyday essentials</h1></div></section></main>}><ListingsContent /></Suspense>;
}
