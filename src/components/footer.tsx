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
        <div className="mx-auto max-w-6xl px-5 py-6 md:px-8">
          <p className="text-xs text-ivory/50">
            © {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
          </p>

          {/* Developer credits */}
          <div className="mt-3 flex items-center justify-center gap-2 text-xs text-ivory/40 sm:justify-start">
            <span>Made by Sahil &amp; Team</span>
            <a
              href="https://wa.me/919575914036"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="inline-flex text-ivory/40 transition-colors hover:text-blush"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="size-4"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
              </svg>
            </a>
            <a
              href="https://www.instagram.com/sahil.n7"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="inline-flex text-ivory/40 transition-colors hover:text-blush"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-4"
              >
                <rect width={20} height={20} x={2} y={2} rx={5} ry={5} />
                <circle cx={12} cy={12} r={5} />
                <circle cx={17.5} cy={6.5} r={1.5} fill="currentColor" stroke="none" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
