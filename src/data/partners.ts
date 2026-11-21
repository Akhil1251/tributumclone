/* ------------------------------------------------------------------
   Consulting & associated partners shown in the auto-scrolling strip.
   If logo is omitted, the name is cleanly formatted as a wordmark tile.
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
  {
    name: "Deloitte Consulting",
    relation: "Strategic Consulting Partner",
  },
  {
    name: "EY Consulting",
    relation: "Corporate Advisory Partner",
  },
  {
    name: "PwC Advisory",
    relation: "Financial Advisory Partner",
  },
  {
    name: "KPMG Global",
    relation: "Tax & Assurance Partner",
  },
  {
    name: "McKinsey & Company",
    relation: "Management Advisory",
  },
  {
    name: "Boston Consulting Group",
    relation: "Strategy & Transformation",
  },
  {
    name: "Standard Chartered",
    relation: "Trade Finance Partner",
  },
  {
    name: "Barclays Corporate",
    relation: "Capital Markets Partner",
  },
];
