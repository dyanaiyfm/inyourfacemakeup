export type CategorySlug =
  | "beauty"
  | "celebrity"
  | "weddings"
  | "editorial"
  | "press"
  | "special-fx";

export type PortfolioCategory = {
  slug: CategorySlug;
  label: string;
  description: string;
  menuDescription: string;
};

export type PortfolioImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  category: CategorySlug;
  lqip?: string;
  /**
   * Stable React key. Sanity dedupes assets by content hash, so the same photo
   * added twice yields the SAME url — `src` is therefore not unique.
   */
  id?: string;
};

export type CategoryCover = {
  src: string;
  thumb: string;
  alt: string;
  lqip?: string;
};

// Display order — this array is the single source of truth for the homepage
// grid, the /portfolio chips and the navbar dropdown, so reordering it here
// reorders all of them together. Bridal leads because it is the primary
// revenue line.
export const categories: PortfolioCategory[] = [
  {
    slug: "weddings",
    label: "Weddings & Bridal",
    description:
      "Romantic, long-lasting bridal beauty designed to help you look and feel your most confident from “I do” to the last dance. On-location services for brides and bridal parties.",
    menuDescription:
      "Bridal looks built around your personality, your dress, and your location",
  },
  {
    slug: "beauty",
    label: "Beauty",
    description:
      "Beauty makeup from natural to high fashion, with a portfolio of published looks.",
    menuDescription:
      "Beauty makeup for magazine publications and special events",
  },
  {
    slug: "celebrity",
    label: "Celebrity",
    description:
      "Professional makeup and hair created for television, film, red carpet appearances, and high-profile talent where every detail matters.",
    menuDescription:
      "Hair and makeup design for celebrities, in production and on the red carpet.",
  },
  {
    slug: "editorial",
    label: "Editorial",
    description:
      "Creative, fashion-forward artistry crafted for magazines, advertising campaigns, and commercial productions where beauty tells a story.",
    menuDescription: "Makeup for magazine spreads and runway",
  },
  {
    slug: "press",
    label: "Press",
    description:
      "A collection of published work, media features, interviews, and industry recognition celebrating decades of artistry.",
    menuDescription: "Selected press features and clippings.",
  },
  {
    slug: "special-fx",
    label: "Special FX",
    description:
      "From subtle character transformations to dramatic special effects, bringing creative concepts and cinematic visions to life.",
    menuDescription: "Special effects makeup for film and television",
  },
];

/**
 * PLACEHOLDER images — the fallback grid for a section Sanity does not serve
 * yet. When every section is published and non-empty in /studio, this array can
 * go — but `categoryCovers` and public/portfolio/thumbs/ must STAY unless
 * Sanity covers all six, since getCategoryCovers() falls back to them for the
 * home grid and navbar dropdown.
 */
export const portfolioImages: PortfolioImage[] = [
  { src: "/portfolio/covers/beauty.jpg", alt: "Beauty makeup portfolio — Dyana Aives", width: 700, height: 700, category: "beauty" },
  { src: "/portfolio/covers/celebrity.jpg", alt: "Celebrity makeup portfolio — Dyana Aives", width: 700, height: 700, category: "celebrity" },
  { src: "/portfolio/covers/weddings.jpg", alt: "Wedding & bridal makeup portfolio — Dyana Aives", width: 700, height: 700, category: "weddings" },
  { src: "/portfolio/covers/editorial.jpg", alt: "Editorial makeup portfolio — Dyana Aives", width: 700, height: 700, category: "editorial" },
  { src: "/portfolio/covers/press.jpg", alt: "Press features — Dyana Aives makeup artist", width: 450, height: 450, category: "press" },
  { src: "/portfolio/covers/special-fx.jpg", alt: "Special FX makeup portfolio — Dyana Aives", width: 450, height: 450, category: "special-fx" },
];

export const categoryCovers: Record<CategorySlug, PortfolioImage> = {
  beauty: { src: "/portfolio/covers/beauty.jpg", alt: "Beauty makeup portfolio — Dyana Aives", width: 700, height: 700, category: "beauty" },
  celebrity: { src: "/portfolio/covers/celebrity.jpg", alt: "Celebrity makeup portfolio — Dyana Aives", width: 700, height: 700, category: "celebrity" },
  weddings: { src: "/portfolio/covers/weddings.jpg", alt: "Wedding & bridal makeup portfolio — Dyana Aives", width: 700, height: 700, category: "weddings" },
  editorial: { src: "/portfolio/covers/editorial.jpg", alt: "Editorial makeup portfolio — Dyana Aives", width: 700, height: 700, category: "editorial" },
  press: { src: "/portfolio/covers/press.jpg", alt: "Press features — Dyana Aives makeup artist", width: 450, height: 450, category: "press" },
  "special-fx": { src: "/portfolio/covers/special-fx.jpg", alt: "Special FX makeup portfolio — Dyana Aives", width: 450, height: 450, category: "special-fx" },
};

export function coverFor(category: CategorySlug): PortfolioImage {
  return categoryCovers[category];
}

export function categoryBySlug(slug: string): PortfolioCategory | undefined {
  return categories.find((c) => c.slug === slug);
}

export type VideoItem = { id: string; title: string };

export const videos: VideoItem[] = [
  { id: "8GKQUa_OZ4U", title: "Dyana on TLC's Covershot makeover show" },
  { id: "gcwRgVKK9U0", title: "On-camera beauty expert — TLC Network" },
];
