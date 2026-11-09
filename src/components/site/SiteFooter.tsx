import logo from "@/assets/Group-35-2.png";

// Every permanent commercial route, kept in the footer as plain crawlable
// <a href> links (not JS-only actions) so every page stays reachable from
// every other page regardless of what's in the main nav.
const FOOTER_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Floor Plan", href: "/floor-plan" },
  { label: "4 BHK Duplex", href: "/floor-plan/4-bhk-duplex" },
  { label: "4 BHK Penthouse", href: "/floor-plan/4-bhk-penthouse" },
  { label: "5 BHK Duplex", href: "/floor-plan/5-bhk-duplex" },
  { label: "5 BHK Penthouse", href: "/floor-plan/5-bhk-penthouse" },
  { label: "Specifications", href: "/specifications" },
  { label: "Price", href: "/price" },
  { label: "Location", href: "/location" },
  { label: "Amenities", href: "/amenities" },
  { label: "Brochure", href: "/brochure" },
  { label: "Site Visit", href: "/site-visit" },
  { label: "Sample Apartment Visit", href: "/sample-house" },
  { label: "Construction Update", href: "/construction-update" },
  { label: "Developer", href: "/developer" },
  { label: "Reviews", href: "/reviews" },
  { label: "Gallery", href: "/gallery" },
  { label: "RERA Details", href: "/rera-legal" },
  { label: "FAQ", href: "/faq" },
  { label: "Blog", href: "/blog" },
  { label: "Contact Us", href: "/contact-us" },
  { label: "4 BHK Near ISKCON", href: "/4-bhk-flats-near-iskcon-ahmedabad" },
  { label: "5 BHK on S.G. Highway", href: "/5-bhk-flats-sg-highway-ahmedabad" },
  { label: "Near Karnavati Club", href: "/flats-near-karnavati-club-ahmedabad" },
  { label: "High-Rise Apartments", href: "/high-rise-apartments-ahmedabad" },
  { label: "Ambli Road Buyer Guide", href: "/luxury-apartments-ambli-road-ahmedabad" },
  { label: "Penthouse Buyer Guide", href: "/penthouse-in-ahmedabad" },
  { label: "Privacy Policy", href: "/privacy-policy" },
];

export function SiteFooter() {
  return (
    <footer className="bg-surface-2 px-5 py-16 text-center md:px-10">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col items-center gap-2">
          <img data-brand-logo src={logo} alt="Maruti 360 logo" className="h-14 w-auto" />
          <span className="text-[10px] uppercase tracking-[0.35em] text-muted-foreground">
            Above It All
          </span>
        </div>

        <nav
          aria-label="Footer"
          className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-[11px] uppercase tracking-[0.16em] text-muted-foreground"
        >
          {FOOTER_LINKS.map((item) => (
            <a key={item.href} href={item.href} className="hover:text-gold">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
          <a
            href="https://www.marutibuildcon.com/"
            target="_blank"
            rel="noreferrer"
            className="hover:text-gold"
          >
            Maruti Buildcon
          </a>
        </div>

        {/* Discreet admin entry — unlabelled, not indexed, credentials verified server-side */}
        <div className="mt-8">
          <a
            href="/secure-login"
            aria-label="Staff access"
            rel="nofollow"
            className="inline-block h-2 w-2 rounded-full bg-muted-foreground/20 align-middle transition-colors hover:bg-gold"
          >
            <span className="sr-only">Staff access</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
