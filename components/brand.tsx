import Link from "next/link";

export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="IndoreNook home">
      <span className="brand-mark"><span>⌂</span></span>
      <span>Indore<span className="brand-accent">Nook</span></span>
    </Link>
  );
}
