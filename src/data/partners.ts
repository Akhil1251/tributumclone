/* ------------------------------------------------------------------
   Consulting & associated partners shown in the auto-scrolling strip.

   Only list organisations that genuinely work with the Group, and use
   their logo with permission.

   How to add one:
     1. Put the logo file in /public/partners/ (SVG or transparent PNG works best)
     2. Add an entry below, e.g.
        { name: "Example Advisors LLP", logo: "/partners/example.svg", relation: "Consulting partner", url: "https://example.com" },

   While this list is empty the strip is hidden on the live site;
   in development it shows placeholder tiles so the layout can be reviewed.
------------------------------------------------------------------- */

export type Partner = {
  name: string;
  /** path in /public, e.g. "/partners/name.svg" — if omitted, the name is shown as a wordmark */
  logo?: string;
  /** short label shown on hover, e.g. "Consulting partner", "Banking partner" */
  relation?: string;
  url?: string;
};

export const partners: Partner[] = [
  // { name: "Partner name", logo: "/partners/partner.svg", relation: "Consulting partner", url: "https://…" },
];
