import Link from "next/link";
import { Brand } from "./brand";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">
          <Link href="/listings">Explore</Link>
          <a href="/#how-it-works">How it works</a>
          <Link className="nav-cta" href="/add-business">List your service <span>→</span></Link>
        </nav>
        <Link className="mobile-add" href="/add-business" aria-label="Add your business">＋</Link>
      </div>
    </header>
  );
}
