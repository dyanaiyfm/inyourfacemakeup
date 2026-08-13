import createImageUrlBuilder from "@sanity/image-url";
import type { SanityImageSource } from "@sanity/image-url/lib/types/types";
import type { ImageLoader } from "next/image";
import type { CategorySlug } from "@/content/portfolio";

// Deliberately free of `next-sanity`'s createClient so client components can
// import the loader without dragging the Sanity client into the browser bundle.
// The project ID and dataset are public identifiers (visible in every CDN URL).
export const projectId =
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "l79tv7dv";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";

const builder = createImageUrlBuilder({ projectId, dataset });

// Fixed document ID per section, shared by the Studio structure and the read
// layer so the two cannot drift.
export const GALLERY_ID_PREFIX = "gallery-";
export const galleryId = (slug: CategorySlug) => `${GALLERY_ID_PREFIX}${slug}`;

// Use `.width().height().fit("crop")` for fixed-ratio crops — that is what
// makes the `hotspot` set in the Studio actually apply.
export function urlFor(source: SanityImageSource) {
  return builder.image(source);
}

const CDN_PREFIX = "https://cdn.sanity.io/";

export function isSanityImage(src: string): boolean {
  return src.startsWith(CDN_PREFIX);
}

// Passed per image via the `loader` prop — never registered globally in
// next.config.ts, which would also capture the local /public images and break
// them.
export const sanityLoader: ImageLoader = ({ src, width, quality }) => {
  const url = new URL(src);

  // If urlFor already baked in a fixed crop, scale its height with the width
  // so re-requesting at another size cannot distort the picture.
  const prevW = Number(url.searchParams.get("w"));
  const prevH = Number(url.searchParams.get("h"));
  if (prevW > 0 && prevH > 0) {
    url.searchParams.set("h", String(Math.round((prevH / prevW) * width)));
  }

  url.searchParams.set("w", String(width));
  url.searchParams.set("q", String(quality ?? 75));
  url.searchParams.set("auto", "format");
  if (!url.searchParams.has("fit")) url.searchParams.set("fit", "max");
  return url.toString();
};
