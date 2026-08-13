import type { Metadata } from "next";
import { BookButton } from "@/components/book-button";
import { testimonials } from "@/content/testimonials";

export const metadata: Metadata = {
  title: "Testimonials",
  description:
    "What directors, producers, photographers, and clients say about working with celebrity makeup artist Dyana Aives.",
};

export default function TestimonialsPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-32 md:px-8">
      <h1 className="font-display text-5xl md:text-6xl">Testimonials</h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">
        A selection from more than two dozen professional recommendations —
        directors, producers, photographers, editors, and clients.
      </p>

      <div className="mt-12 columns-1 gap-6 md:columns-2">
        {testimonials.map((t) => (
          <figure
            key={t.name}
            className="mb-6 break-inside-avoid border border-ink/10 bg-ivory/50 p-7"
          >
            <blockquote className="leading-relaxed text-ink-soft">
              “{t.quote}”
            </blockquote>
            <figcaption className="mt-5">
              <p className="font-display text-lg text-ink">{t.name}</p>
              <p className="text-xs uppercase tracking-wide text-ink-soft">
                {t.role}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>

      <p className="mt-4 text-xs text-ink-soft">
        Sourced from LinkedIn recommendations.
      </p>

      <div className="mt-12 text-center">
        <BookButton size="lg">Book Now</BookButton>
      </div>
    </div>
  );
}
