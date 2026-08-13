import type { Metadata } from "next";
import Link from "next/link";
import { PortfolioGallery } from "@/components/portfolio-gallery";
import { categories } from "@/content/portfolio";
import { getPortfolioImages } from "@/lib/sanity";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Beauty, celebrity, bridal, editorial, press, and special FX makeup by celebrity makeup artist Dyana Aives.",
};

export default async function PortfolioPage() {
  const images = await getPortfolioImages();
  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-32 md:px-8">
      <h1 className="font-display text-5xl md:text-6xl">Portfolio</h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">
        Three decades of faces — television, film, fashion, and weddings. Browse
        everything below, or jump to a category.
      </p>

      <nav aria-label="Portfolio categories" className="mt-8 flex flex-wrap gap-2">
        {categories.map((c) => (
          <Link
            key={c.slug}
            href={`/portfolio/${c.slug}`}
            className="border border-ink/20 px-4 py-2 text-sm tracking-wide transition-colors hover:border-blush-deep hover:bg-blush/40"
          >
            {c.label}
          </Link>
        ))}
        <Link
          href="/portfolio/video"
          className="border border-ink/20 px-4 py-2 text-sm tracking-wide transition-colors hover:border-blush-deep hover:bg-blush/40"
        >
          Video
        </Link>
      </nav>

      <div className="mt-10">
        <PortfolioGallery images={images} />
      </div>
    </div>
  );
}
