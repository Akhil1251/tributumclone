/* AtmosPOLE™ product content (Tributum Power).
   x / y = hotspot position on /atmospole/pole-street.jpg, in % of the image.
   detail = close-up shown in the detail view: which photo, the point to centre (in % of that photo) and zoom.
            "head" = /atmospole/pole-head.jpg (sharp close-up of the head unit), "street" = pole-street.jpg. */

export const poleFeatures = [
  {
    title: "Solar Panel",
    text: "The solar panel mounted on the light fixture powers the pole's sensors, displays and lights, reducing grid dependency.",
    points: ["Self-powered daytime operation", "Mounted on the light fixture for clear sun exposure"],
    x: 77,
    y: 13.8,
    detail: { src: "head", x: 85, y: 30, zoom: 2.4 },
  },
  {
    title: "Smart Camera",
    text: "A centrally mounted camera adds safety and monitoring to every pole.",
    points: ["Wide-angle street coverage", "Weather-sealed housing", "Ready for traffic and safety analytics"],
    x: 44,
    y: 16.2,
    detail: { src: "head", x: 50, y: 41, zoom: 2.8 },
  },
  {
    title: "Twin LED Street Lights",
    text: "Two LED heads on side arms light the road and footpath, replacing a conventional street light.",
    points: ["Dual high-efficiency LED heads", "Solar-backed operation"],
    x: 19,
    y: 16.4,
    detail: { src: "head", x: 14, y: 40, zoom: 1.9 },
  },
  {
    title: "Mist Scrubbing",
    text: "Nozzles release a fine water mist that captures PM2.5 and PM10 particles and settles them out of the breathing zone.",
    points: ["Five nozzle levels on each side", "Targets roadside dust and smoke"],
    x: 63,
    y: 22.5,
    detail: { src: "street", x: 60, y: 22, zoom: 2.4 },
  },
  {
    title: "Ambient Air Quality",
    text: "A screen shows the air around the pole before treatment, with live PM10, PM2.5 and a plain-language health status.",
    points: ["Real-time PM10 and PM2.5"],
    x: 43,
    y: 34,
    detail: { src: "street", x: 43, y: 33, zoom: 2.1 },
  },
  {
    title: "Treated Air Quality",
    text: "A second screen shows the air after mist scrubbing, total air cleaned in the last 24 hours, and the Air Pulse™ Index.",
    points: ["Before vs after, side by side", "Live 24-hour cleaned-air counter"],
    x: 43,
    y: 54,
    detail: { src: "street", x: 43, y: 53, zoom: 2.1 },
  },
  {
    title: "Digital Ad Display",
    text: "An eye-level digital screen rotates campaigns for drivers and pedestrians, turning every pole into a media point.",
    points: ["Rotating multi-brand campaigns", "Helps fund operation and maintenance"],
    x: 43,
    y: 71,
    detail: { src: "street", x: 43, y: 70, zoom: 2.1 },
  },
];

export const poleModels = [
  { name: "Smart", height: "6 m", screens: "Two 1′×2′ screens and one 2′×4′ screen." },
  { name: "Ultra", height: "8 m", screens: "Elevated living, powered by clean air. Two 1′×2′ screens and one 2′×4′ screen." },
  { name: "Smart, large-format", height: "6 m", screens: "One 2′×8′ screen and one 2′×4′ screen." },
];

export const poleCapabilities = [
  "Environmental intelligence & sensing",
  "Solar-backed smart lighting",
  "Active mist air-treatment",
  "Digital display & public messaging",
  "Connected Wi-Fi & IoT infrastructure",
  "Security camera & safety analytics",
  "EV charging ready",
];

export const developerBenefits = [
  { title: "Differentiate", text: "Climate-positive smart infrastructure that sets a development apart." },
  { title: "Premium appeal", text: "Cleaner environments and smart infrastructure appeal to modern buyers." },
  { title: "Revenue assets", text: "Each pole's display can host local advertising, brand promotions and community messaging." },
  { title: "Solar-powered", text: "Can operate on solar power, reducing streetlight electricity costs (additional cost applies)." },
];
