import { defineArrayMember, defineField, defineType } from "sanity";
import { categories } from "@/content/portfolio";

// The array member is the `image` type ITSELF, not an object wrapping an image
// — wrapping it silently disables multi-file upload. Array order is the display
// order.
export const portfolioGallery = defineType({
  name: "portfolioGallery",
  title: "Portfolio section",
  type: "document",
  fields: [
    defineField({
      name: "category",
      title: "Section",
      type: "string",
      options: {
        list: categories.map((c) => ({ title: c.label, value: c.slug })),
      },
      // Set by the folder the client opened; shown so it is obvious which
      // section is being edited, but not editable from in here.
      readOnly: true,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "photos",
      title: "Photos",
      description:
        "Drag photos straight in — you can drop a whole batch at once. " +
        "Drag a photo up or down to change the order they appear on the site.",
      type: "array",
      of: [
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({
              name: "alt",
              title: "Describe this photo (for Google & screen readers)",
              description:
                'Optional. One short sentence, e.g. "Soft glam bridal look ' +
                'with a natural glow". Left blank, the section name is used.',
              type: "string",
              validation: (rule) =>
                rule
                  .min(5)
                  .warning("A few more words would help Google find this."),
            }),
            defineField({
              name: "cover",
              title: "Use as the cover for this section",
              description:
                "Tick this on ONE photo. It becomes the thumbnail on the home " +
                "page and in the Portfolio menu. If none is ticked, the first " +
                "photo is used.",
              type: "boolean",
              initialValue: false,
            }),
          ],
        }),
      ],
    }),
  ],
  preview: {
    select: { category: "category", photos: "photos" },
    prepare: ({ category, photos }) => {
      const count = Array.isArray(photos) ? photos.length : 0;
      const label =
        categories.find((c) => c.slug === category)?.label ?? "Section";
      return {
        title: label,
        subtitle: count === 1 ? "1 photo" : `${count} photos`,
        media: Array.isArray(photos) ? photos[0] : undefined,
      };
    },
  },
});

export const schemaTypes = [portfolioGallery];
