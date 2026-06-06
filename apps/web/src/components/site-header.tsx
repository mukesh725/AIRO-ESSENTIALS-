import Link from "next/link";

const navItems = [
  ["Shop", "#provisions"],
  ["Clinic", "#clinic"],
  ["Pharmacy", "#pharmacy"],
  ["Bakery", "#bakery"],
  ["Collective", "#collective"]
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-charcoal/10 bg-alabaster/95 backdrop-blur-md">
      <div className="luxury-shell flex items-center justify-between py-5">
      <Link href="/" className="font-serif text-3xl font-medium tracking-wide">
        AIRO Essentials
      </Link>
      <nav className="hidden items-center gap-8 text-xs font-medium uppercase tracking-[0.22em] text-charcoal-muted lg:flex">
        {navItems.map(([label, href]) => (
          <a key={label} href={href} className="transition-colors duration-[400ms] ease-luxury-out hover:text-charcoal">
            {label}
          </a>
        ))}
      </nav>
      <a
        href="#provisions"
        className="hidden border border-charcoal/10 px-5 py-3 text-xs font-semibold uppercase tracking-[0.22em] text-charcoal transition-colors duration-[400ms] ease-luxury-out hover:bg-charcoal hover:text-alabaster md:inline-flex"
      >
        Shop now
      </a>
      </div>
    </header>
  );
}
