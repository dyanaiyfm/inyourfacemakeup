export type PressItem = {
  outlet: string;
  detail: string;
  href?: string;
};

export const press: PressItem[] = [
  {
    outlet: "People Magazine",
    detail: "Featured",
    href: "https://people.com/style/beauty-app-founder-megan-obrien-petitions-sexist-south-carolina-law-preventing-freelance-work/",
  },
  {
    outlet: "TLC",
    detail: "On-camera beauty expert — Covershot makeover show",
  },
  {
    outlet: "MTV · VH1 · Bravo",
    detail: "Makeup work seen on network television",
  },
  {
    outlet: "IMDb",
    detail: "Film & television credits",
    href: "https://www.imdb.com/name/nm1444931/",
  },
];

export const clientBrands = [
  "Coca-Cola",
  "Nintendo",
  "American Express",
  "Oreo",
  "Applebee's",
  "People",
  "TLC",
  "MTV",
  "Bravo",
];

// NOTE: `celebrityClients` and `runwayCommissions` lived here but were rendered
// nowhere, so they were removed. The copy is preserved under "Content written
// but not published" in README.md — restore from there if Dyana confirms the
// names should appear on the site.

export const charityWork = [
  "Make-A-Wish Foundation",
  "Broadway Cares / Equity Fights AIDS",
  "Dress for Success",
  "The Mayor's Fund to Advance New York City",
];
