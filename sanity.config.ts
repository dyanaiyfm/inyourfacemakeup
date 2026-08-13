"use client";

import { defineConfig } from "sanity";
import { structureTool, type StructureResolver } from "sanity/structure";
import { schemaTypes } from "./src/sanity/schema";
import { categories } from "./src/content/portfolio";
import { galleryId } from "@/lib/sanity-image";

// Project ID and dataset are public identifiers (they appear in every image
// CDN URL) — no secrets belong in this file.
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "l79tv7dv";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";

/**
 * One folder per portfolio section. Each opens that section's single document
 * directly — no intermediate list, no "create new" step — so the client lands
 * straight on the photo array and can drop a whole batch in. Document IDs are
 * fixed (`gallery-weddings`), which is what makes each folder a singleton
 * rather than a list that could accumulate duplicates.
 */
const structure: StructureResolver = (S) =>
  S.list()
    .title("Photos")
    .items(
      categories.map((c) =>
        S.listItem()
          .id(c.slug)
          .title(c.label)
          .child(
            S.document()
              .schemaType("portfolioGallery")
              .documentId(galleryId(c.slug))
              .title(c.label)
              .initialValueTemplate(`portfolioGallery-${c.slug}`)
          )
      )
    );

export default defineConfig({
  name: "default",
  title: "InUrFace Photo Manager",
  projectId,
  dataset,
  basePath: "/studio",
  plugins: [structureTool({ structure })],
  schema: {
    types: schemaTypes,
    templates: (prev) => [
      ...prev,
      ...categories.map((c) => ({
        id: `portfolioGallery-${c.slug}`,
        title: c.label,
        schemaType: "portfolioGallery",
        value: { category: c.slug },
      })),
    ],
  },
  document: {
    /**
     * The six section documents are fixed containers, not content the client
     * creates or removes — each is pinned to one ID by the structure above.
     * "Delete" would destroy a whole section (the pane then shows a read-only
     * "deleted" document), and "Duplicate" would spawn a random-ID copy that
     * the site ignores, so a photo added to it would silently never appear.
     * Photos are removed from inside the Photos array instead.
     */
    actions: (prev, { schemaType }) =>
      schemaType === "portfolioGallery"
        ? prev.filter(
            (action) => !["delete", "duplicate"].includes(action.action ?? "")
          )
        : prev,
  },
});
