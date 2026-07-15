"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

export function SearchBox({ compact = false }: { compact?: boolean }) {
  const [query, setQuery] = useState("");
  const router = useRouter();
  const submit = (event: FormEvent) => {
    event.preventDefault();
    router.push(`/listings${query.trim() ? `?search=${encodeURIComponent(query.trim())}` : ""}`);
  };

  return (
    <form className={`search-box ${compact ? "search-box-compact" : ""}`} onSubmit={submit}>
      <span className="search-icon">⌕</span>
      <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search PGs, tiffins, localities..." aria-label="Search local services" />
      <button type="submit">{compact ? "Search" : <><span>Find services</span><span className="arrow">→</span></>}</button>
    </form>
  );
}
