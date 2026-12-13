import type { CalEvent } from "@/lib/cal";

export type Service = {
  slug: string;
  title: string;
  description: string;
  priceNote: string;
  calEvent: CalEvent;
  ctaLabel: string;
  featured?: boolean;
  bridal?: boolean;
};

export const services: Service[] = [
  {
    slug: "wedding-bridal-makeup",
    title: "Wedding & Bridal Makeup",
    description:
      "Your wedding day deserves a look that's uniquely yours. Every makeup application is personalized to your style, your vision, and the moments you'll remember forever. On-location services for you and your bridal party.",
    priceNote: "Starting at $150",
    calEvent: "bridal-consult",
    ctaLabel: "Book a bridal consultation",
    featured: true,
    bridal: true,
  },
  {
    slug: "makeup-application",
    title: "Makeup Application",
    description:
      "Professional makeup application for day or night — headshots, red carpet, photo shoots, weddings, and special events.",
    priceNote: "Starting at $150",
    calEvent: "event-makeup",
    ctaLabel: "Book event makeup",
    featured: true,
  },
  {
    slug: "makeup-lessons",
    title: "Makeup Lessons",
    description:
      "As a former instructor, Dyana has infinite patience and extensive knowledge to share. Whether you're an aspiring makeup artist or just looking for a few extra tips, book a lesson and learn how to achieve that pro-artist look.",
    priceNote: "Starting at $200",
    calEvent: "makeup-lesson",
    ctaLabel: "Book a 1:1 lesson",
    featured: true,
  },
  {
    slug: "makeup-concierge",
    title: "Makeup Concierge / Beauty Intervention",
    description:
      "Dyana will go where no one should: into your collection of smudgy lipsticks, caked mascaras, and mysterious unwearables. She edits what works and what doesn't, takes you shopping for the right makeup for you, then teaches you how to correctly apply it.",
    priceNote: "Starting at $150/hour (2-hour minimum)",
    calEvent: "intro-15",
    ctaLabel: "Start with a free intro call",
  },
  {
    slug: "on-camera-expert",
    title: "On-Camera Beauty Expert & Guest Speaker",
    description:
      "On-camera beauty expert and speaker for shows, segments, and events — as seen on TLC, MTV, VH1, and Bravo, and featured in the Guide to Become a Makeup Artist. Call for details.",
    priceNote: "Rates upon request",
    calEvent: "intro-15",
    ctaLabel: "Book an intro call",
  },
  {
    slug: "content-creation",
    title: "Content Creation & Brand Collaborations",
    description:
      "Got a product or service you'd like reviewed or promoted? Let's develop a strategy that helps your business grow — product reviews, tutorials, and UGC campaigns, small to large, with personal attention you can't get from mega-influencers.",
    priceNote: "Campaign pricing upon request",
    calEvent: "intro-15",
    ctaLabel: "Discuss a collaboration",
  },
];

// NOTE: the `featured` flag above is currently read by nothing — a "featured
// services" section was planned and never built. The flags are left in place so
// the section can be added without re-deciding which three services it shows.
