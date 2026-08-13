import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PortfolioGallery } from "@/components/portfolio-gallery";
import { categories, categoryBySlug } from "@/content/portfolio";
import { getPortfolioImages } from "@/lib/sanity";

export const revalidate = 60;

type Params = { category: string };

export function generateStaticParams(): Params[] {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { category } = await params;
  const cat = categoryBySlug(category);
  if (!cat) return {};
  return {
    title: `${cat.label} Portfolio`,
    description: cat.description,
  };
}

export default async function PortfolioCategoryPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { category } = await params;
  const cat = categoryBySlug(category);
  if (!cat) notFound();

  const images = await getPortfolioImages(cat.slug);

  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-32 md:px-8">
      <p className="text-xs uppercase tracking-[0.25em] text-pink-deep">
        <Link href="/portfolio" className="hover:text-pink">
          Portfolio
        </Link>
      </p>
      <h1 className="mt-3 font-display text-5xl md:text-6xl">{cat.label}</h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">
        {cat.description}
      </p>

      <nav aria-label="Portfolio categories" className="mt-8 flex flex-wrap gap-2">
        {categories.map((c) => (
          <Link
            key={c.slug}
            href={`/portfolio/${c.slug}`}
            aria-current={c.slug === cat.slug ? "page" : undefined}
            className={
              c.slug === cat.slug
                ? "border border-blush bg-blush px-4 py-2 text-sm tracking-wide text-ink"
                : "border border-ink/20 px-4 py-2 text-sm tracking-wide transition-colors hover:border-blush-deep hover:bg-blush/40"
            }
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
