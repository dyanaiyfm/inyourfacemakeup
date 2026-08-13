import type { Metadata } from "next";
import { BookButton } from "@/components/book-button";
import { services } from "@/content/services";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Wedding and bridal makeup in Charleston, SC, makeup lessons, event makeup, on-camera beauty expertise, and brand collaborations by Dyana Aives.",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": services.map((service) => ({
    "@type": "Service",
    name: service.title,
    description: service.description,
    provider: {
      "@type": "LocalBusiness",
      name: SITE_NAME,
      url: SITE_URL,
    },
    areaServed: [{ "@type": "City", name: "Charleston" }],
  })),
};

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-32 md:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <h1 className="font-display text-5xl md:text-6xl">Services</h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">
        Whether you're planning a wedding in Charleston, attending a special
        event, or booking a personalized makeup lesson, every service begins
        with a conversation about your style, your goals, and the look you
        want.
      </p>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {services.map((service) => (
          <article
            key={service.slug}
            id={service.slug}
            className={cn(
              "flex flex-col border p-7 sm:p-9",
              service.bridal
                ? "border-rose/40 bg-blush/70"
                : "border-ink/10 bg-ivory/50"
            )}
          >
            <h2 className="font-display text-3xl">{service.title}</h2>
            <p className="mt-4 flex-1 leading-relaxed text-ink-soft">
              {service.description}
            </p>
            <p className="mt-5 text-sm font-medium uppercase tracking-wide text-pink-deep">
              {service.priceNote}
            </p>
            <div className="mt-4">
              <BookButton event={service.calEvent} variant="outline">
                {service.ctaLabel}
              </BookButton>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
