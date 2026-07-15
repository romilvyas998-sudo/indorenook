import Link from "next/link";
import { Brand } from "./brand";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div>
          <Brand />
          <p>Making the everyday search for a good place and good food in Indore a little easier.</p>
        </div>
        <div className="footer-links">
          <strong>Explore</strong>
          <Link href="/listings?category=pg">PGs & hostels</Link>
          <Link href="/listings?category=tiffin">Tiffin services</Link>
          <span className="muted">Tuition centers <em>Coming soon</em></span>
        </div>
        <div className="footer-links">
          <strong>For businesses</strong>
          <Link href="/add-business">Add your business</Link>
          <a href="mailto:hello@indorenook.in">hello@indorenook.in</a>
        </div>
      </div>
      <div className="shell footer-bottom">© {new Date().getFullYear()} IndoreNook · Built with care in Indore</div>
    </footer>
  );
}
