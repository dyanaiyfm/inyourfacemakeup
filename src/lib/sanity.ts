import { createClient } from "next-sanity";
import type { SanityImageSource } from "@sanity/image-url/lib/types/types";
import {
  categories,
  coverFor,
  portfolioImages as placeholders,
  type CategoryCover,
  type CategorySlug,
  type PortfolioImage,
} from "@/content/portfolio";
import { ARTIST_NAME } from "@/lib/site";
import {
  GALLERY_ID_PREFIX,
  dataset,
  galleryId,
  projectId,
  urlFor,
} from "./sanity-image";

// The project ID is public by design (it appears in every CDN image URL);
// published documents in a public dataset need NO token.
export { projectId, dataset };

const PROD = process.env.NODE_ENV === "production";

const client = createClient({
  projectId,
  dataset,
  apiVersion: "2025-06-01",
  // CDN responses are cached, so publishing takes a while to show up — fine in
  // production, feels broken in dev. Timeout keeps builds from hanging offline.
  useCdn: PROD,
  timeout: 8000,
  maxRetries: 0,
});

const CACHE = { next: { revalidate: PROD ? 60 : 0 } } as const;

// `url` is the *base* asset URL — delivery size is appended by `sanityLoader`
// at render time. `image` is kept whole so `urlFor` can honour the hotspot.
const GALLERY_FIELDS = `
  _id,
  category,
  "photos": photos[]{
    "id": _key,
    alt,
    cover,
    "image": @,
    "url": asset->url,
    "lqip": asset->metadata.lqip,
    "w": asset->metadata.dimensions.width,
    "h": asset->metadata.dimensions.height
  }
`;

type PhotoRow = {
  id: string | null;
  alt: string | null;
  cover: boolean | null;
  image: SanityImageSource | null;
  url: string | null;
  lqip: string | null;
  w: number | null;
  h: number | null;
};

type GalleryRow = {
  _id: string;
  category: CategorySlug | null;
  photos: PhotoRow[] | null;
};

type SanityRow = PhotoRow & { category: CategorySlug };

type ValidRow = SanityRow & { url: string };

// The document ID is the source of truth for the section — it is fixed by the
// Studio structure, so a `category` field that failed to populate can never
// strand a section's photos.
function categoryOf(g: GalleryRow): CategorySlug | null {
  const fromId = g._id.replace(/^drafts\./, "").slice(GALLERY_ID_PREFIX.length);
  const match = categories.find((c) => c.slug === fromId)?.slug;
  if (match) return match;
  return categories.find((c) => c.slug === g.category)?.slug ?? null;
}

function flatten(rows: GalleryRow[] | null): SanityRow[] {
  return (rows ?? []).flatMap((g) => {
    const category = categoryOf(g);
    if (!category) return [];
    return (g.photos ?? []).map((p) => ({ ...p, category }));
  });
}

// `alt` is deliberately NOT required: it is optional in the Studio, and a blank
// description must never make a published photo disappear from the site.
const isValid = (r: SanityRow): r is ValidRow => Boolean(r.url);

function altFor(row: ValidRow): string {
  if (row.alt) return row.alt;
  const label = categories.find((c) => c.slug === row.category)?.label;
  return label ? `${label} — ${ARTIST_NAME}` : ARTIST_NAME;
}

function fallback(category?: CategorySlug): PortfolioImage[] {
  return category
    ? placeholders.filter((p) => p.category === category)
    : placeholders;
}

export async function getPortfolioImages(
  category?: CategorySlug
): Promise<PortfolioImage[]> {
  try {
    const filter = category ? ` && _id == $id` : "";
    const rows = await client.fetch<GalleryRow[]>(
      `*[_type == "portfolioGallery"${filter}]{${GALLERY_FIELDS}}`,
      category ? { id: galleryId(category) } : {},
      CACHE
    );
    const valid = flatten(rows).filter(isValid);
    if (valid.length === 0) return fallback(category);
    return valid.map((r) => ({
      src: r.url,
      alt: altFor(r),
      width: Math.round(r.w ?? 1200),
      height: Math.round(r.h ?? 900),
      category: r.category,
      lqip: r.lqip ?? undefined,
      id: r.id ?? undefined,
    }));
  } catch {
    return fallback(category);
  }
}

function localCover(slug: CategorySlug): CategoryCover {
  const cover = coverFor(slug);
  return {
    src: cover.src,
    thumb: `/portfolio/thumbs/${slug}.webp`,
    alt: cover.alt,
  };
}

export async function getCategoryCovers(): Promise<
  Record<CategorySlug, CategoryCover>
> {
  const covers = Object.fromEntries(
    categories.map((c) => [c.slug, localCover(c.slug)])
  ) as Record<CategorySlug, CategoryCover>;

  try {
    const rows = await client.fetch<GalleryRow[]>(
      `*[_type == "portfolioGallery"]{${GALLERY_FIELDS}}`,
      {},
      CACHE
    );

    for (const gallery of rows ?? []) {
      const category = categoryOf(gallery);
      if (!category) continue;
      const photos = (gallery.photos ?? [])
        .map((p) => ({ ...p, category }))
        .filter(isValid);
      const pick = photos.find((p) => p.cover) ?? photos[0];
      if (!pick || !pick.image) continue;
      covers[category] = {
        src: pick.url,
        thumb: urlFor(pick.image)
          .width(224)
          .height(128)
          .fit("crop")
          .auto("format")
          .url(),
        alt: altFor(pick),
        lqip: pick.lqip ?? undefined,
      };
    }
  } catch {
    // Local covers already in place.
  }

  return covers;
}
