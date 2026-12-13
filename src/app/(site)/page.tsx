import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
} from "lucide-react";
import { BookButton } from "@/components/book-button";
import { HeroSlideshow } from "@/components/hero-slideshow";
import { buttonVariants } from "@/components/ui/button";
import { services } from "@/content/services";
import { featuredTestimonials } from "@/content/testimonials";
import { categories } from "@/content/portfolio";
import { getCategoryCovers } from "@/lib/sanity";
import { CdnImage } from "@/components/cdn-image";
import { clientBrands, press } from "@/content/press";
import { socials } from "@/content/links";
import {
  ARTIST_NAME,
  CONTACT_EMAIL,
  DEFAULT_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site";
import { cn } from "@/lib/utils";

export const revalidate = 60;

const SOCIAL_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Facebook,
  Instagram,
  LinkedIn: Linkedin,
  YouTube: Youtube,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: ARTIST_NAME,
      jobTitle: "Luxury Bridal & Beauty Makeup Artist",
      description: DEFAULT_DESCRIPTION,
      email: `mailto:${CONTACT_EMAIL}`,
      url: SITE_URL,
      sameAs: [
        "https://www.instagram.com/inurfacemakeup_official",
        "https://www.tiktok.com/@inurfacemakeup",
        "https://www.youtube.com/user/daives",
        "https://www.facebook.com/inurfacemakeup",
        "https://www.linkedin.com/in/dyanaaives",
        "https://www.imdb.com/name/nm1444931/",
      ],
    },
    {
      "@type": "LocalBusiness",
      "@id": `${SITE_URL}/#charleston`,
      name: `${SITE_NAME} — Charleston`,
      description:
        "Bridal and event makeup artist serving Charleston, South Carolina and the Lowcountry.",
      url: SITE_URL,
      email: CONTACT_EMAIL,
      founder: { "@id": `${SITE_URL}/#person` },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Charleston",
        addressRegion: "SC",
        addressCountry: "US",
      },
    },
  ],
};

function ArrowLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-1 font-medium text-ink underline decoration-rose decoration-2 underline-offset-8 transition-colors hover:text-pink hover:decoration-pink"
    >
      {children} <ChevronRight className="h-4 w-4 text-pink" />
    </Link>
  );
}

export default async function HomePage() {
  const covers = await getCategoryCovers();

  const weddingService = services.find((s) => s.bridal)!;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero sizing is deliberate — do not "simplify". Phones: bottom-anchored
          copy at 85svh keeps the headline off the subject's face (centred copy
          landed across her eyes). Laptops: lg:h-[50vw] shows the 2:1 banner
          uncropped; max-h-[100svh] (not 92) avoids re-cropping on common laptop
          heights, and any residual crop is vertical, offset by the `focus`
          values in hero-slideshow.tsx so her head is never clipped. */}
      <section className="relative isolate flex min-h-[85svh] items-end bg-ink pb-10 md:min-h-[92svh] md:items-center md:pb-0 lg:h-[50vw] lg:max-h-[100svh] lg:min-h-0">
        <HeroSlideshow />
        {/* Two scrims, not one gradient with breakpoint overrides — a partial
            override fails silently. */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/95 via-ink/55 to-ink/15 md:hidden" />
        <div className="absolute inset-0 -z-10 hidden bg-gradient-to-r from-ink/40 via-ink/50 to-ink/80 md:block" />
        <div className="relative mx-auto w-full max-w-6xl px-5 md:px-8">
          <div className="md:ml-auto md:max-w-xl">
            <p className="text-xs uppercase tracking-[0.3em] text-ivory/80">
              {ARTIST_NAME} · Charleston, SC
            </p>
            <h1 className="mt-3 font-display text-3xl leading-[1.1] text-ivory sm:text-5xl md:text-6xl lg:text-7xl">
              Luxury Bridal & Beauty Makeup Artist
            </h1>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-ivory/90 sm:mt-5 sm:text-base md:text-lg">
              Beautiful makeup and hair tailored to you for weddings, special
              occasions, and every unforgettable moment.
            </p>
            <div className="mt-5 flex flex-wrap gap-3 sm:mt-8 sm:gap-4">
              <Link
                href="/portfolio"
                className={cn(
                  buttonVariants({ variant: "outline-inverse", size: "default" }),
                  "sm:h-12 sm:px-8 sm:text-base"
                )}
              >
                Portfolio
              </Link>
              <BookButton size="default" className="sm:h-12 sm:px-8 sm:text-base">
                Book Now
              </BookButton>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-label="Selected clients and features"
        className="border-b border-ink/10"
      >
        <div className="mx-auto max-w-6xl px-5 py-10 md:px-8">
          <p className="text-center text-xs uppercase tracking-[0.25em] text-ink-soft">
            Trusted by
          </p>
          <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {clientBrands.map((brand) => (
              <li
                key={brand}
                className="font-display text-lg tracking-wide text-ink/60"
              >
                {brand}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 md:grid-cols-2 md:px-8 md:py-28">
        <div className="relative aspect-[3/4] overflow-hidden">
          <Image
            src="/about.jpg"
            alt="Placeholder portrait — replace with a photo of Dyana Aives at work"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-ink-soft">
            {ARTIST_NAME}
          </p>
          <h2 className="mt-3 font-display text-4xl leading-tight md:text-5xl">
            Meet The
            <br />
            Makeup Artist
          </h2>
          <p className="mt-5 leading-relaxed text-ink-soft">
            Over the past 30 years, I have worked with some of the most famous
            faces in television, film, and fashion. My makeup has graced the
            pages of fashion magazines & runways worldwide.
          </p>
          <ul className="mt-6 flex flex-wrap items-center gap-4">
            {socials.map((s) => {
              const Icon = SOCIAL_ICONS[s.label];
              return (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="text-pink transition-colors hover:text-pink-deep"
                  >
                    {Icon ? (
                      <Icon className="h-5 w-5" />
                    ) : (
                      <span className="text-xs font-semibold uppercase tracking-wide">
                        {s.label}
                      </span>
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="mt-8">
            <ArrowLink href="/about">About Dyana</ArrowLink>
          </div>
        </div>
      </section>

      <section className="bg-blush/40">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 md:grid-cols-2 md:px-8 md:py-28">
          <div>
            <h2 className="font-display text-4xl leading-tight md:text-5xl">
              Wedding Makeup
            </h2>
            <p className="mt-5 leading-relaxed text-ink-soft">
              {weddingService.description}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <ArrowLink href="/portfolio/weddings">Wedding Portfolio</ArrowLink>
              <BookButton event="bridal-consult" variant="outline" size="sm">
                Book a bridal consultation
              </BookButton>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden">
            <CdnImage
              src={covers.weddings.src}
              alt={covers.weddings.alt}
              lqip={covers.weddings.lqip}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => {
            const img = covers[c.slug];
            return (
              <article key={c.slug}>
                <Link
                  href={`/portfolio/${c.slug}`}
                  data-cursor="view"
                  className="group relative block aspect-square overflow-hidden"
                  aria-label={`${c.label} portfolio`}
                >
                  <CdnImage
                    src={img.src}
                    alt={img.alt}
                    lqip={img.lqip}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </Link>
                <h3 className="mt-6 font-display text-3xl">
                  {c.label} Portfolio
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                  {c.description}
                </p>
                <div className="mt-4">
                  <ArrowLink href={`/portfolio/${c.slug}`}>
                    View Portfolio
                  </ArrowLink>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="bg-ink text-ivory">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <h2 className="text-center font-display text-4xl text-ivory md:text-5xl">
            Kind words
          </h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {featuredTestimonials.map((t) => (
              <figure key={t.name} className="border-t border-rose/50 pt-6">
                <blockquote className="text-sm leading-relaxed text-ivory/85">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-5">
                  <p className="font-display text-lg">{t.name}</p>
                  <p className="text-xs uppercase tracking-wide text-ivory/60">
                    {t.role}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link
              href="/testimonials"
              className="inline-flex items-center gap-2 text-sm font-medium uppercase tracking-wide text-blush transition-colors hover:text-ivory"
            >
              Read more testimonials <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section aria-label="Press" className="border-b border-ink/10">
        <div className="mx-auto max-w-6xl px-5 py-14 md:px-8">
          {/* Grid, not flex-wrap — item widths vary too much to wrap evenly. */}
          <ul className="grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {press.map((item) => (
              <li key={item.outlet} className="text-center">
                {item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-display text-xl text-ink/70 transition-colors hover:text-pink-deep"
                  >
                    {item.outlet}
                  </a>
                ) : (
                  <span className="font-display text-xl text-ink/70">
                    {item.outlet}
                  </span>
                )}
                <p className="mt-1 text-xs uppercase tracking-wide text-ink-soft">
                  {item.detail}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 text-center md:px-8 md:py-28">
        <h2 className="mx-auto max-w-2xl font-display text-4xl md:text-5xl">
          Your event deserves a professional in your corner
        </h2>
        <p className="mx-auto mt-4 max-w-xl leading-relaxed text-ink-soft">
          Weddings, red carpets, photo shoots, or a lesson that finally makes
          your makeup bag make sense — start with a free 15-minute call.
        </p>
        <div className="mt-8">
          <BookButton size="lg">Book Now</BookButton>
        </div>
      </section>
    </>
  );
}
