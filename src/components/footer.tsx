import Link from "next/link";
import Image from "next/image";
import { socials } from "@/content/links";
import { CONTACT_EMAIL, LOCATIONS, SITE_NAME } from "@/lib/site";

const FOOTER_NAV = [
  { href: "/portfolio", label: "Portfolio" },
  { href: "/services", label: "Services" },
  { href: "/coaching", label: "Coaching" },
  { href: "/book", label: "Book" },
  { href: "/about", label: "About" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/collabs", label: "Work With Me" },
  { href: "/links", label: "Links" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="bg-ink text-ivory">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-3 md:px-8">
        <div>
          <Image
            src="/inurface-footer-logo.svg"
            alt="InUrFace Makeup"
            width={170}
            height={41}
            unoptimized
          />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ivory/70">
            Celebrity makeup artist Dyana Aives — 30+ years across television,
            film, fashion, and weddings. Based in{" "}
            {LOCATIONS.map((l) => `${l.city}, ${l.region}`).join(" and ")};
            available to travel.
          </p>
        </div>

        <nav aria-label="Footer">
          <p className="text-xs uppercase tracking-widest text-ivory/50">
            Explore
          </p>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
            {FOOTER_NAV.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-ivory/80 transition-colors hover:text-blush"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-xs uppercase tracking-widest text-ivory/50">
            Follow
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ivory/80 transition-colors hover:text-blush"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-ivory/80 transition-colors hover:text-blush"
            >
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>
      </div>
      <div className="border-t border-ivory/10">
        <p className="mx-auto max-w-6xl px-5 py-6 text-xs text-ivory/50 md:px-8">
          © {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
