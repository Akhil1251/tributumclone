import type { CompanyId } from "./site";

/* ------------------------------------------------------------------
   Global presence map data.
   - id: ISO 3166-1 numeric code (matches world-atlas geometry ids)
   - companies: which group companies are active / focused there
   - city + coords: optional pin (use for small states like UAE, Qatar)
   TODO: confirm the real markets and company assignments.
------------------------------------------------------------------- */

export type Region =
  | "Europe"
  | "Middle East"
  | "Africa"
  | "South Asia"
  | "East & South-East Asia";

export type Market = {
  id: string;
  name: string;
  region: Region;
  companies: CompanyId[];
  city?: string;
  coords?: [number, number]; // [lon, lat]
  hq?: boolean;
};

const ALL: CompanyId[] = ["consultants", "capital", "impex", "power"];

export const markets: Market[] = [
  // South Asia
  { id: "356", name: "India", region: "South Asia", companies: ["consultants", "capital", "power"], city: "New Delhi", coords: [77.21, 28.61], hq: true },
  // { id: "524", name: "Nepal", region: "South Asia", companies: ["consultants","capital","impex","power"] },
  { id: "050", name: "Bangladesh", region: "South Asia", companies: ["consultants", "impex"] },
  { id: "144", name: "Sri Lanka", region: "South Asia", companies: ["consultants", "impex"] },
  { id: "586", name: "Afganistan", region: "South Asia", companies: ["consultants", "impex"] },


  // Middle East
  { id: "784", name: "Gulf Cooperation Council (GCC)", region: "Middle East", companies: ["consultants", "capital", "impex", "power"], city: "Dubai · Abu Dhabi", coords: [55.27, 25.2] },
  // { id: "682", name: "Saudi Arabia", region: "Middle East", companies: [], city: "Riyadh", coords: [46.68, 24.71] },
  // { id: "634", name: "Qatar", region: "Middle East", companies: [], city: "Doha", coords: [51.53, 25.29] },
  // { id: "512", name: "Oman", region: "Middle East", companies: [], city: "Muscat", coords: [58.41, 23.59] },
  // { id: "414", name: "Kuwait", region: "Middle East", companies: [], city: "Kuwait City", coords: [47.98, 29.37] },
  // { id: "048", name: "Bahrain", region: "Middle East", companies: [], city: "Manama", coords: [50.58, 26.23] },
  // { id: "368", name: "Iraq", region: "Middle East", companies: [] },
  { id: "400", name: "Jordan", region: "Middle East", companies: ["impex"] },
  { id: "422", name: "Lebanon", region: "Middle East", companies: [] },
  { id: "152", name: "Syria", region: "Middle East", companies: ["impex"] },

  // Europe
  { id: "826", name: "United Kingdom", region: "Europe", companies: ["consultants", "capital"], city: "London", coords: [-0.13, 51.51] },
  { id: "834", name: "Germany", region: "Europe", companies: ["consultants"], city: "London", coords: [-0.13, 51.51] },
  { id: "1203", name: "Czech Republic", region: "Europe", companies: ["consultants", "capital"], city: "London", coords: [-0.13, 51.51] },
  { id: "124", name: "France", region: "Europe", companies: ["consultants"], city: "London", coords: [-0.13, 51.51] },


  // Africa
  { id: "818", name: "Egypt", region: "Africa", companies: ["impex"] },
  { id: "686", name: "Senegal", region: "Africa", companies: ["consultants", "impex"] },
  { id: "288", name: "Ghana", region: "Africa", companies: ["impex"] },
  { id: "384", name: "Côte d'Ivoire", region: "Africa", companies: ["impex"] },
  { id: "566", name: "Nigeria", region: "Africa", companies: ["impex"], city: "Lagos", coords: [3.38, 6.52] },
  { id: "120", name: "Cameroon", region: "Africa", companies: ["impex"] },
  { id: "231", name: "Ethiopia", region: "Africa", companies: ["impex"] },
  { id: "180", name: "DR Congo", region: "Africa", companies: ["impex"] },
  { id: "404", name: "Kenya", region: "Africa", companies: ["impex", "consultants"], city: "Nairobi", coords: [36.82, -1.29] },
  { id: "800", name: "Uganda", region: "Africa", companies: ["impex"] },
  { id: "834", name: "Tanzania", region: "Africa", companies: ["consultants"] },
  { id: "894", name: "Zambia", region: "Africa", companies: ["impex"] },
  { id: "072", name: "Botswana", region: "Africa", companies: ["impex"] },
  { id: "710", name: "South Africa", region: "Africa", companies: [], city: "Johannesburg", coords: [28.05, -26.2] },

  // East & South-East Asia
  { id: "496", name: "Mongolia", region: "East & South-East Asia", companies: ["impex"] },
  { id: "704", name: "Vietnam", region: "East & South-East Asia", companies: ["impex"] },
  { id: "116", name: "Cambodia", region: "East & South-East Asia", companies: ["impex"] },
  { id: "116", name: "China", region: "East & South-East Asia", companies: ["impex"] },
  { id: "116", name: "Indonesia", region: "East & South-East Asia", companies: ["impex"] },
];

export const regions: Region[] = [
  "South Asia",
  "Middle East",
  "Africa",
  "Europe",
  "East & South-East Asia",
];
