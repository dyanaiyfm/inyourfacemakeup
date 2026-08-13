"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu as MenuIcon, X } from "lucide-react";
import { BookButton } from "@/components/book-button";
import {
  Menu,
  MenuItem,
  HoveredLink,
  ProductItem,
} from "@/components/motion/navbar-menu";
import { categories, type CategorySlug } from "@/content/portfolio";
import { services } from "@/content/services";
import { cn } from "@/lib/utils";

const PLAIN_LINKS = [
  { href: "/coaching", label: "Coaching" },
  { href: "/about", label: "About" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/contact", label: "Contact" },
];

const MOBILE_LINKS = [
  { href: "/portfolio", label: "Portfolio" },
  { href: "/services", label: "Services" },
  ...PLAIN_LINKS,
  { href: "/collabs", label: "Collabs" },
];

// `thumbs` are pre-cropped 224×128 per category, resolved from Sanity by the
// site layout (or the local WebP when nothing is uploaded).
export function Header({ thumbs }: { thumbs: Record<CategorySlug, string> }) {
  const pathname = usePathname();
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
    setActive(null);
  }, [pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-ink/10 bg-ivory text-ink">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5 md:px-8">
        <Link
          href="/"
          className="flex items-center"
          aria-label="InUrFace Makeup — home"
        >
          <Image
            src="/inurface-logo.svg"
            alt="InUrFace Makeup"
            width={158}
            height={38}
            priority
            unoptimized
          />
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          <Menu setActive={setActive}>
            <MenuItem setActive={setActive} active={active} item="Portfolio">
              <div className="grid grid-cols-2 gap-x-8 gap-y-4">
                {categories.map((c) => (
                  <ProductItem
                    key={c.slug}
                    title={c.label}
                    href={`/portfolio/${c.slug}`}
                    src={thumbs[c.slug]}
                    description={c.menuDescription}
                  />
                ))}
              </div>
              <div className="mt-4 border-t border-ink/10 pt-3">
                <HoveredLink href="/portfolio/video">
                  Video & on-camera work →
                </HoveredLink>
              </div>
            </MenuItem>
            <MenuItem setActive={setActive} active={active} item="Services">
              <div className="flex flex-col space-y-3">
                {services.map((s) => (
                  <HoveredLink key={s.slug} href={`/services#${s.slug}`}>
                    {s.title}
                  </HoveredLink>
                ))}
              </div>
            </MenuItem>
            {PLAIN_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm tracking-wide transition-colors hover:text-pink",
                  pathname.startsWith(link.href) ? "text-pink" : "text-ink/80"
                )}
              >
                {link.label}
              </Link>
            ))}
          </Menu>
          <BookButton size="sm">Book Now</BookButton>
        </div>

        {/* Preloaded so the Portfolio menu paints instantly on first hover.
            Both sources skip Next's on-demand optimizer, which was the real
            source of the 1–2s skeleton (sharp runs per image on a cold cache).
            React hoists real <link rel="preload"> into <head>. */}
        {categories.map((c) => (
          <link key={c.slug} rel="preload" as="image" href={thumbs[c.slug]} />
        ))}

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="p-2 lg:hidden"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <nav
          aria-label="Mobile"
          className="border-t border-ink/10 bg-ivory px-5 pb-8 pt-4 text-ink lg:hidden"
        >
          <ul className="space-y-4">
            {MOBILE_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="block font-display text-2xl">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <BookButton className="w-full">Book Now</BookButton>
          </div>
        </nav>
      )}
    </header>
  );
}
