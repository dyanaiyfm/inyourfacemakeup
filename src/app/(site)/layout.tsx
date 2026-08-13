import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { SiteCursor } from "@/components/motion/cursor";
import { getCategoryCovers } from "@/lib/sanity";
import type { CategorySlug } from "@/content/portfolio";

// Chrome for the public site only — deliberately NOT in the root layout. The
// Studio at /studio is a full-screen app, where the fixed header would float
// over its toolbar and SiteCursor's `cursor: none` rule would strip the native
// cursor from its inputs and drag handles.
export default async function SiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  // Fetched here because Header is a client component; caching stays on the
  // underlying client.fetch, so this stays static.
  const covers = await getCategoryCovers();
  const thumbs = Object.fromEntries(
    Object.entries(covers).map(([slug, cover]) => [slug, cover.thumb])
  ) as Record<CategorySlug, string>;

  return (
    <>
      <Header thumbs={thumbs} />
      <main>{children}</main>
      <Footer />
      <SiteCursor />
    </>
  );
}
