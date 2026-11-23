/* Photography — Unsplash (free Unsplash License).
   Optimized with targeted dimension constraints (?w=...&q=80) to drastically reduce
   download sizes and avoid freezing or slow image loading. */
const u = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const photos = {
  hero: "/hero/seven-horses.webp", // Seven Running Horses (3D motion, dusty fog)
  curved: u("1723047579305-6cbaeb915f2a", 800), // curved glass facade
  consultants: "/team/tcpl-partners.jpg", // TCPL 3-partners portrait
  capital: u("1690944851207-3f288c8fcd0b", 800), // towers, looking up
  impex: u("1691591765923-3bd6f12f4209", 800), // container ship and port cranes
  power: "/atmospole/power-hero.jpg", // AtmosPOLE smart boulevard (Tributum Power)
  cta: u("1594655151913-93647a6d998e", 1200), // glass facade
};

/* Photo for each group company (cards, company page hero) */
export const companyPhotos: Record<"consultants" | "capital" | "impex" | "power", string> = {
  consultants: "/team/tcpl-partners.jpg",
  capital: photos.capital,
  impex: photos.impex,
  power: "/atmospole/power-hero.jpg",
};
