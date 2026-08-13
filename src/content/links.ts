export type BioLink = {
  label: string;
  href: string;
  description?: string;
  internal?: boolean;
};

export const bioLinks: BioLink[] = [
  {
    label: "Book a session",
    href: "/book",
    description: "Lessons, bridal consults, and event makeup",
    internal: true,
  },
  {
    label: "Contour lesson",
    href: "https://www.tiktok.com/t/ZTr2VRqdv/",
    description: "TikTok tutorial",
  },
  {
    label: "Concealer tutorial",
    href: "https://www.tiktok.com/t/ZTr24xvea/",
    description: "TikTok tutorial",
  },
  {
    label: "YouTube channel",
    href: "https://www.youtube.com/user/daives",
    description: "Beauty reviews, tutorials, travel & lifestyle",
  },
  {
    label: "InUrFace Makeup merch",
    href: "https://gogigit.com/product/inurface-makeup-can-cooler",
  },
  {
    label: "Shop my Amazon finds",
    href: "https://www.amazon.com/shop/inurfacemakeup_official",
  },
  {
    label: "Media kit for brands",
    href: "/collabs",
    description: "Past brand work and collaboration formats",
    internal: true,
  },
  {
    label: "Featured in People Magazine",
    href: "https://people.com/style/beauty-app-founder-megan-obrien-petitions-sexist-south-carolina-law-preventing-freelance-work/",
  },
  {
    label: "Collabstr profile",
    href: "https://collabstr.com/inurfacemakeup",
  },
  {
    label: "Influence.co profile",
    href: "https://influence.co/inurfacemakeup",
  },
  {
    label: "IMDb resume",
    href: "https://www.imdb.com/name/nm1444931/",
  },
];

export type SocialLink = { label: string; href: string };

export const socials: SocialLink[] = [
  { label: "Instagram", href: "https://www.instagram.com/inurfacemakeup_official" },
  { label: "TikTok", href: "https://www.tiktok.com/@inurfacemakeup" },
  { label: "YouTube", href: "https://www.youtube.com/user/daives" },
  { label: "Facebook", href: "https://www.facebook.com/inurfacemakeup" },
  // TODO: confirm the current Pinterest profile URL with the client before launch
  { label: "Pinterest", href: "https://www.pinterest.com/inurfacemakeup2/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/dyanaaives" },
  { label: "IMDb", href: "https://www.imdb.com/name/nm1444931/" },
];
