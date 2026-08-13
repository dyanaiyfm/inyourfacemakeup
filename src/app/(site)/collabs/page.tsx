import type { Metadata } from "next";
import Link from "next/link";
import { BookButton } from "@/components/book-button";
import { buttonVariants } from "@/components/ui/button";
import { clientBrands } from "@/content/press";
import { CONTACT_EMAIL } from "@/lib/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Brand Collaborations & Media Kit",
  description:
    "Partner with celebrity makeup artist and content creator Dyana Aives — product reviews, tutorials, UGC, and campaigns for beauty and lifestyle brands.",
};

const FORMATS = [
  {
    title: "Product reviews",
    detail:
      "Honest, expert-led reviews from a working celebrity makeup artist — the credibility mega-influencers can't offer.",
  },
  {
    title: "Tutorials",
    detail:
      "Application tutorials featuring your product, for TikTok, Instagram, and YouTube.",
  },
  {
    title: "UGC & campaign content",
    detail:
      "Small to large campaigns with personal attention, developed together around your growth goals.",
  },
  {
    title: "On-camera & speaking",
    detail:
      "On-camera beauty expertise for segments, launches, and events — as seen on TLC, MTV, VH1, and Bravo.",
  },
];

export default function CollabsPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-32 md:px-8">
      <p className="text-xs uppercase tracking-[0.25em] text-pink-deep">
        For brands
      </p>
      <h1 className="mt-3 font-display text-5xl md:text-6xl">
        Work with Dyana
      </h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">
        30+ years as a celebrity makeup artist, content creator, and brand
        backer. Got a product or service you'd like reviewed or promoted?
        Let's develop a strategy that helps your business grow.
      </p>

      {/* Audience snapshot — two cards, so the grid is two columns. Leaving it
          at three would strand a card in a half-empty row. */}
      <section className="mt-12 grid gap-4 sm:grid-cols-2">
        <div className="border border-ink/10 bg-ivory/50 p-6 text-center">
          <p className="font-display text-4xl text-pink-deep">10.9K</p>
          <p className="mt-1 text-xs uppercase tracking-wide text-ink-soft">
            Combined followers
          </p>
        </div>
        <div className="border border-ink/10 bg-ivory/50 p-6 text-center">
          <p className="font-display text-4xl text-pink-deep">30+ yrs</p>
          <p className="mt-1 text-xs uppercase tracking-wide text-ink-soft">
            Industry expertise
          </p>
        </div>
      </section>

      <section className="mt-16">
        <h2 className="font-display text-3xl">Selected brand work</h2>
        <ul className="mt-6 flex flex-wrap gap-x-10 gap-y-3">
          {clientBrands.map((brand) => (
            <li
              key={brand}
              className="font-display text-xl tracking-wide text-ink/60"
            >
              {brand}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16">
        <h2 className="font-display text-3xl">Content formats</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {FORMATS.map((format) => (
            <div
              key={format.title}
              className="border border-ink/10 bg-ivory/50 p-7"
            >
              <h3 className="font-display text-2xl">{format.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                {format.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16 border border-rose/50 bg-ivory/50 p-8 text-center sm:p-12">
        <h2 className="font-display text-3xl">Let's talk about your brand</h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-ink-soft">
          Email{" "}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="text-pink-deep underline underline-offset-4 hover:text-pink"
          >
            {CONTACT_EMAIL}
          </a>{" "}
          with your product and goals, send a message through the contact form,
          or grab 15 minutes on the calendar.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-4">
          <BookButton>Book an intro call</BookButton>
          <Link
            href="/contact"
            className={cn(buttonVariants({ variant: "outline" }))}
          >
            Contact form
          </Link>
        </div>
      </section>
    </div>
  );
}
