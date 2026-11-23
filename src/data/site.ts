/* ------------------------------------------------------------------
   All website copy lives here so it can be edited in one place.
------------------------------------------------------------------- */

export const site = {
  name: "Tributum Group",
  tagline: "The Power to Move Forward. The Vision to Go Further.",
  descriptor: "A Diversified Business Group",
  summary:
    "Inspired by the seven horses, symbolising strength, energy and continuous progress, Tributum Group brings together diverse businesses, expertise and opportunities under one vision — creating value and driving growth across industries.",
  email: "info@tributum.in",
  phone: "+91 99103 28734",
  phoneHref: "+919910328734",
  location: "India",
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Companies", href: "/companies" },
  { label: "Industries", href: "/industries" },
  { label: "Team", href: "/team" },
  { label: "Contact Us", href: "/contact" },
];

export type CompanyId = "consultants" | "capital" | "impex" | "power";

export type Company = {
  id: CompanyId;
  slug: string;
  name: string;
  short: string;
  vertical: string;
  headline: string;
  summary: string;
  intro: string[];
  services: string[];
  focusAreas?: { title: string; text: string }[];
  logo: string;
  moments?: string[];
  serviceDetails?: { title: string; text: string }[];
  vision?: string;
  closing?: { title: string; text: string };
};

export const companies: Company[] = [
  {
    id: "consultants",
    logo: "/companies/consultants.png",
    slug: "tributum-consultants",
    name: "Tributum Consultants Private Limited",
    short: "Tributum Consultants",
    vertical: "Consulting",
    headline: "Clarity in Strategy. Confidence in Decisions.",
    summary:
      "Strategic business consulting, corporate advisory and business transformation support.",
    intro: [
      "Tributum Consultants Private Limited is positioned as the Group's consulting platform, focused on helping businesses assess opportunities, address strategic challenges and make informed commercial decisions.",
      "The company can serve as a partner to organisations seeking structured thinking, business planning and practical support for growth and transformation.",
    ],
    services: [
      "Business strategy and management consulting",
      "Business planning and commercial evaluation",
      "Market research and opportunity assessment",
      "Corporate and operational advisory",
      "Business development and strategic partnerships",
    ],
    serviceDetails: [
      { title: "Business strategy & management consulting", text: "Defining direction: where to compete, how to win and what to prioritise — translated into decisions management can act on." },
      { title: "Business planning & commercial evaluation", text: "Plans that hold up to scrutiny — assumptions made explicit, scenarios tested and commercial viability assessed." },
      { title: "Market research & opportunity assessment", text: "Sizing and testing opportunities with structured research — from the total market to the share that is genuinely addressable." },
      { title: "Corporate & operational advisory", text: "Aligning structure, processes and operating model with strategy, so the organisation can deliver what it plans." },
      { title: "Business development & strategic partnerships", text: "Identifying and structuring relationships with partners, counterparties and channels that extend reach and capability." },
    ],
    moments: [
      "Entering a new market or segment",
      "Evaluating a new commercial opportunity",
      "Preparing a business plan for stakeholders",
      "Strengthening operations and structure",
      "Building strategic partnerships",
    ],
  },
  {
    id: "capital",
    logo: "/companies/capital.png",
    slug: "unified-capital-consulting",
    name: "Unified Capital Consulting LLP",
    short: "Unified Capital",
    vertical: "Capital Advisory",
    headline: "Connecting Businesses with Capital and Opportunity.",
    summary:
      "Capital advisory, corporate finance, fundraising support and strategic financial solutions.",
    intro: [
      "Unified Capital Consulting LLP is positioned as the Group's capital and financial advisory platform, supporting businesses in evaluating funding options, strengthening financial strategies and exploring suitable capital-raising opportunities.",
      "The firm's focus is to connect commercial objectives with appropriate financial solutions, while taking into account the needs of businesses, investors and other stakeholders.",
    ],
    services: [
      "Corporate finance and funding advisory",
      "Fundraising strategy and transaction support",
      "Pre-IPO and IPO support",
      "Financial modelling and business valuation support",
      "Capital structure and financing strategy",
      "Investor and financial-institution coordination",
      "Transaction preparation and commercial due diligence support",
    ],
    serviceDetails: [
      { title: "Corporate Finance", text: "Funding advisory and financial strategy that connects a company's objectives with the right financial architecture." },
      { title: "Fundraising & Capital Advisory", text: "Strategy, positioning and coordination across the investors and institutions relevant to each mandate." },
      { title: "IPO & Pre-IPO", text: "Readiness, structuring and preparation for the disciplined path from private company to listing." },
      { title: "Valuation & Financial Modelling", text: "Models and valuation perspectives built to support decisions, negotiations and capital raising." },
      { title: "Capital Structure", text: "Equity, debt and financing layers — structured around the plan, the risk profile and the stakeholders involved." },
      { title: "Transaction Preparation", text: "Preparation, diligence support and documentation, organised into a clear and controlled process." },
    ],
  },
  {
    id: "impex",
    logo: "/companies/impex.png",
    slug: "tributum-impex",
    name: "Tributum Impex LLP",
    short: "Tributum Impex",
    vertical: "International Trade",
    headline: "Connecting Markets. Enabling Global Trade.",
    summary:
      "Domestic and international trade, import-export opportunities, sourcing and commercial partnerships across markets.",
    intro: [
      "Tributum Impex LLP is positioned as the Group's international trade platform, focused on facilitating commercial opportunities between suppliers, buyers and markets.",
      "With a focus on dependable business relationships and commercially viable transactions, the company can build connections across domestic and international supply chains and explore opportunities in cross-border commerce.",
    ],
    services: [
      "Import and export of goods",
      "Domestic and international sourcing",
      "Supplier and buyer development",
      "Trade facilitation and commercial coordination",
      "Cross-border business partnerships",
      "Market-entry and trade opportunity assessment",
    ],
  },
  {
    id: "power",
    logo: "/companies/power.png",
    slug: "tributum-power",
    name: "Tributum Power Private Limited",
    short: "Tributum Power",
    vertical: "Power & Energy",
    headline: "Powering Smarter Cities. Advancing a Sustainable Energy Future.",
    summary:
      "Tributum Power focuses on AtmosPOLE™, an intelligent urban climate infrastructure platform, alongside emerging opportunities across the renewable power sector.",
    intro: [
      "Tributum Power Private Limited focuses on developing and exploring opportunities at the intersection of smart urban infrastructure, climate technology and renewable energy. A key area of focus is AtmosPOLE™, an India-designed modular urban climate infrastructure platform integrating environmental sensing, air-treatment capabilities, smart lighting, connectivity and digital intelligence to support cleaner, smarter and more resilient cities.",
      "Alongside AtmosPOLE™, the company aims to explore opportunities across the broader renewable power sector, including solar energy, clean-energy infrastructure, energy-efficient technologies and strategic partnerships for sustainable power solutions.",
      "Through innovation, technology integration and collaboration with public- and private-sector stakeholders, Tributum Power seeks to contribute to the development of intelligent urban environments and scalable clean-energy solutions.",
    ],
    services: [
      "AtmosPOLE™ urban climate infrastructure",
      "Solar and renewable power projects",
      "Clean-energy infrastructure",
      "Energy-efficient technologies",
      "Smart-city and connected public infrastructure",
      "Strategic partnerships and project development",
    ],
    focusAreas: [
      {
        title: "AtmosPOLE™ — Intelligent Urban Climate Infrastructure",
        text: "Development and deployment of modular smart infrastructure integrating environmental monitoring, air treatment, intelligent lighting, connectivity and digital services to improve urban spaces and climate resilience.",
      },
      {
        title: "Renewable Power Opportunities",
        text: "Exploring commercially viable opportunities in solar power, renewable energy projects, clean-energy infrastructure and associated technologies.",
      },
      {
        title: "Smart City and Sustainable Infrastructure",
        text: "Exploring integrated urban solutions combining smart lighting, environmental intelligence, EV charging, digital displays and connected public infrastructure.",
      },
      {
        title: "Strategic Partnerships and Project Development",
        text: "Collaborating with technology providers, infrastructure developers, government bodies, utilities and investors to identify and develop scalable projects.",
      },
    ],
    vision:
      "To advance the future of sustainable infrastructure by combining intelligent urban climate solutions with emerging renewable power opportunities—creating scalable models that support cleaner cities, efficient energy systems and long-term environmental resilience.",
    closing: {
      title: "Building the Future of Smart and Sustainable Infrastructure",
      text: "We welcome partnerships with investors, technology providers, developers and institutional stakeholders interested in AtmosPOLE™, smart-city infrastructure and renewable energy opportunities.",
    },
  },
];

export const companyById = Object.fromEntries(
  companies.map((c) => [c.id, c]),
) as Record<CompanyId, Company>;

export const whoWeAre = [
  "Tributum Group brings together complementary business capabilities to help enterprises identify opportunities, navigate complexity and pursue sustainable growth. Through our group companies, we aim to connect business strategy with financial insight, domestic and international markets, and emerging infrastructure opportunities.",
  "Our approach is built on professionalism, commercial understanding, trusted relationships and a long-term perspective on value creation.",
];

export const approach = [
  {
    title: "Strategic Thinking",
    text: "Understanding business objectives and identifying practical pathways to achieve them.",
  },
  {
    title: "Commercial Focus",
    text: "Evaluating opportunities through financial, operational and market perspectives.",
  },
  {
    title: "Connected Capabilities",
    text: "Bringing together complementary expertise across the Group's business verticals.",
  },
  {
    title: "Responsible Growth",
    text: "Building long-term relationships through transparent, professional and disciplined execution.",
  },
];

export const vision =
  "To build a respected and diversified business group that connects capital, commerce, strategy and infrastructure to create enduring value for businesses and stakeholders.";

export const mission =
  "To help businesses unlock opportunities by combining commercial insight, financial understanding, market connectivity and a commitment to responsible growth.";

export const about = {
  title: "A Group Built Around Opportunity",
  paragraphs: [
    "Tributum Group is envisioned as a diversified business platform bringing together expertise across consulting, capital advisory, international trade and the power sector. Our group structure enables us to focus on distinct business opportunities while maintaining a shared commitment to professionalism, commercial discipline and long-term value creation.",
    "We believe that sustainable business growth comes from a combination of informed decision-making, strong relationships, effective execution and the ability to adapt to changing markets.",
    "Through our group companies, we seek to support businesses at different stages of their journey—from identifying opportunities and evaluating financial options to accessing markets and exploring infrastructure-led growth.",
  ],
};

export const values = [
  {
    title: "Integrity and Trust",
    text: "We value transparent communication, ethical conduct and enduring professional relationships.",
  },
  {
    title: "Purposeful Execution",
    text: "We focus on commercially sound decisions and practical approaches to achieving business objectives.",
  },
  {
    title: "Innovation and Adaptability",
    text: "We embrace new ideas, evolving markets and opportunities to improve how businesses operate and grow.",
  },
  {
    title: "Long-Term Value",
    text: "We aim to build businesses and partnerships that are resilient, responsible and positioned for sustainable growth.",
  },
];

export const whyUs = {
  intro:
    "We aim to differentiate ourselves through a connected business approach, combining specialised verticals with a common focus on commercial outcomes.",
  points: [
    {
      title: "Complementary Expertise",
      text: "Distinct business verticals that address different but potentially interconnected market opportunities.",
    },
    {
      title: "Market Connectivity",
      text: "A focus on connecting businesses, counterparties and opportunities across domestic and international markets.",
    },
    {
      title: "Commercial Perspective",
      text: "Emphasis on sound analysis, financial discipline and viable business outcomes.",
    },
    {
      title: "Relationship-Led Growth",
      text: "Building professional partnerships founded on trust, communication and a shared understanding of objectives.",
    },
  ],
};

/* lead = primary focus, support = complementary capability */
export const industries: {
  title: string;
  text: string;
  lead: CompanyId;
  support: CompanyId[];
}[] = [
  {
    title: "Corporate and Professional Services",
    text: "Strategy, planning and advisory support for enterprises making considered commercial decisions.",
    lead: "consultants",
    support: ["capital"],
  },
  {
    title: "Financial and Capital Advisory",
    text: "Corporate finance, fundraising, valuation and transaction preparation for growing businesses.",
    lead: "capital",
    support: ["consultants"],
  },
  {
    title: "International Trade and Commerce",
    text: "Sourcing, buyer and supplier development and cross-border commercial coordination.",
    lead: "impex",
    support: ["consultants"],
  },
  {
    title: "Energy and Power Infrastructure",
    text: "Smart urban infrastructure, AtmosPOLE™ and renewable-energy opportunities.",
    lead: "power",
    support: ["capital", "impex"],
  },
  {
    title: "Strategic Partnerships and Business Development",
    text: "Building relationships between businesses, counterparties and markets across the Group.",
    lead: "consultants",
    support: ["capital", "impex", "power"],
  },
];

/* How the companies connect — illustrative examples */
export const connections: { from: CompanyId; to: CompanyId; title: string; text: string }[] = [
  { from: "consultants", to: "capital", title: "Strategy informs financing", text: "A business plan from Consultants becomes the basis for a capital strategy." },
  { from: "capital", to: "power", title: "Capital for infrastructure", text: "Capital advisory supports energy and infrastructure projects." },
  { from: "power", to: "impex", title: "Equipment and sourcing", text: "Trade capability supports sourcing for power-sector projects." },
  { from: "impex", to: "consultants", title: "Market entry", text: "Strategic assessment guides entry into new trade markets." },
];

export const ipoStages = [
  { title: "Readiness assessment", text: "Business, governance and reporting readiness" },
  { title: "Pre-IPO structuring", text: "Corporate structure and pre-IPO capital" },
  { title: "Due diligence", text: "Financial, legal and business diligence" },
  { title: "DRHP & documentation", text: "Draft offer document preparation" },
  { title: "Regulatory review", text: "Observations, responses and approvals" },
  { title: "Marketing & listing", text: "Positioning, investor engagement, listing" },
];

/* "Which opportunity are you exploring?" rows on the home page */
export const pathways: { lead: string; accent: string; text: string; company: CompanyId }[] = [
  {
    lead: "You need",
    accent: "strategic clarity.",
    text: "You are weighing an opportunity, a new market or a transformation. We help structure the thinking, test the commercial case and plan the path forward.",
    company: "consultants",
  },
  {
    lead: "You are",
    accent: "raising capital.",
    text: "You are evaluating funding options or preparing for a transaction. We help shape the financing strategy and coordinate with investors and institutions.",
    company: "capital",
  },
  {
    lead: "You are",
    accent: "trading across borders.",
    text: "You are sourcing, importing or exporting. We help connect suppliers, buyers and markets through dependable, commercially viable relationships.",
    company: "impex",
  },
  {
    lead: "You are building",
    accent: "smarter cities.",
    text: "You are exploring urban climate infrastructure or renewable power. We bring AtmosPOLE™ and project partnerships to the table.",
    company: "power",
  },
];

export const faqs = [
  {
    q: "What is Tributum Group?",
    a: "Tributum Group is a diversified business group bringing together expertise across strategic consulting, capital advisory, international trade and the power sector through four group companies.",
  },
  {
    q: "Are the group companies separate legal entities?",
    a: "Yes. Tributum Group is a collective reference to the group companies presented on this website. Each company is a separate legal entity and operates subject to its own business scope, contractual obligations and applicable laws.",
  },
  {
    q: "Which company should I speak with?",
    a: "Strategy and advisory needs sit with Tributum Consultants; funding and transactions with Unified Capital Consulting; import-export and sourcing with Tributum Impex; and smart infrastructure, AtmosPOLE™ and renewable energy with Tributum Power. If you are unsure, contact the Group and we will direct your enquiry.",
  },
  {
    q: "What is AtmosPOLE™?",
    a: "AtmosPOLE™ is an India-designed modular urban climate infrastructure platform integrating environmental sensing, air-treatment capabilities, smart lighting, connectivity and digital intelligence to support cleaner, smarter and more resilient cities.",
  },
  {
    q: "How do we start working together?",
    a: "Share a few details through our contact form—your organisation, area of interest and what you are exploring. The relevant team will get in touch to begin the conversation.",
  },
];

/* TODO: replace with real leadership profiles (add a photo path to show a portrait) */
export const team: { name: string; role: string; company: string; bio: string; photo?: string }[] = [
  {
    name: "Leadership Name",
    role: "Founder & Managing Director",
    company: "Tributum Group",
    bio: "Provides strategic direction to the Group and leads relationships with partners, investors and institutions.",
  },
  {
    name: "Leadership Name",
    role: "Director",
    company: "Tributum Consultants",
    bio: "Leads strategy, business planning and advisory engagements for clients across sectors.",
  },
  {
    name: "Leadership Name",
    role: "Partner",
    company: "Unified Capital Consulting",
    bio: "Leads corporate finance, fundraising strategy and transaction support.",
  },
  {
    name: "Leadership Name",
    role: "Partner",
    company: "Tributum Impex",
    bio: "Leads sourcing, trade facilitation and cross-border partnerships.",
  },
  {
    name: "Leadership Name",
    role: "Director",
    company: "Tributum Power",
    bio: "Leads AtmosPOLE™, renewable power opportunities and project development.",
  },
];

export const disclaimer =
  "Tributum Group is a collective reference to the group companies presented on this website. Each company is a separate legal entity and operates subject to its own business scope, contractual obligations and applicable laws. The information on this website is for general informational purposes only and does not constitute an offer, investment recommendation or financial, legal or tax advice.";

export const clocks = [
  { city: "New Delhi", tz: "Asia/Kolkata" },
  { city: "Dubai", tz: "Asia/Dubai" },
  { city: "London", tz: "Europe/London" },
  { city: "Nairobi", tz: "Africa/Nairobi" },
];
