import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { bioLinks, socials } from "@/content/links";
import { ARTIST_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Links",
  description:
    "All of Dyana Aives' links in one place — booking, TikTok tutorials, YouTube, merch, Amazon storefront, media kit, and press.",
};

export default function LinksPage() {
  return (
    <div className="mx-auto max-w-xl px-5 pb-24 pt-32">
      <div className="text-center">
        <p className="text-xs uppercase tracking-[0.25em] text-pink-deep">
          @inurfacemakeup_official
        </p>
        <h1 className="mt-3 font-display text-4xl">{ARTIST_NAME}</h1>
        <p className="mt-2 text-sm text-ink-soft">
          Celebrity makeup artist · Content creator · 30+ years
        </p>
      </div>

      <ul className="mt-10 space-y-3">
        {bioLinks.map((link) => (
          <li key={link.href}>
            {link.internal ? (
              <Link
                href={link.href}
                className="group flex items-center justify-between border border-ink/15 bg-ivory/60 px-5 py-4 transition-colors hover:border-pink"
              >
                <span>
                  <span className="block font-medium">{link.label}</span>
                  {link.description && (
                    <span className="mt-0.5 block text-xs text-ink-soft">
                      {link.description}
                    </span>
                  )}
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-pink-deep transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            ) : (
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between border border-ink/15 bg-ivory/60 px-5 py-4 transition-colors hover:border-pink"
              >
                <span>
                  <span className="block font-medium">{link.label}</span>
                  {link.description && (
                    <span className="mt-0.5 block text-xs text-ink-soft">
                      {link.description}
                    </span>
                  )}
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-pink-deep transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            )}
          </li>
        ))}
      </ul>

      <ul className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
        {socials.map((s) => (
          <li key={s.label}>
            <a
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-soft transition-colors hover:text-pink-deep"
            >
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
