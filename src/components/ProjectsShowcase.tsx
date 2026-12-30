'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight, CheckCircle2, MapPin, X } from 'lucide-react';

type Category =
  | 'All'
  | 'Infrastructure'
  | 'Renewable Energy'
  | 'Global Trade'
  | 'Structured Finance';

type Project = {
  num: string;
  title: string;
  category: Exclude<Category, 'All'>;
  location: string;
  metric: string | null;
  image: string;
  framework: string;
  highlights: string[];
  paragraphs: string[];
};

const CATEGORIES: Category[] = [
  'All',
  'Infrastructure',
  'Renewable Energy',
  'Global Trade',
  'Structured Finance',
];

const PROJECTS: Project[] = [
  {
    num: '01',
    title: 'International Township Development',
    category: 'Infrastructure',
    location: 'Dakar, Senegal | West Africa',
    metric: '€325 Million+',
    image: '/atmospole/promenade.jpg',
    framework: 'EPC-F (Engineering, Procurement, Construction & Financing)',
    highlights: [
      'Project financing facilitated for the Government of Senegal',
      'Strategic partnership established with a major EPC enterprise',
      'Landmark residential township in central Dakar',
    ],
    paragraphs: [
      'Facilitated a landmark residential township development in the heart of Dakar, the capital city of Senegal, under an EPC-F (Engineering, Procurement, Construction and Financing) framework.',
      'The engagement encompassed facilitating project financing for the Government of Senegal and establishing a strategic partnership with a major EPC enterprise for project execution.',
    ],
  },
  {
    num: '02',
    title: 'National Reconstruction & Infrastructure Development',
    category: 'Infrastructure',
    location: 'Afghanistan | Central & South Asia',
    metric: 'Hydropower & Grid',
    image: '/projects/hero.jpg',
    framework: 'In Association with Afghan United Bank',
    highlights: [
      'Hydropower projects & power transmission networks',
      'Strategic road infrastructure development',
      'Close association with Afghan United Bank',
    ],
    paragraphs: [
      "Successfully participated in Afghanistan's reconstruction and redevelopment programmes, in close association with Afghan United Bank, facilitating strategic infrastructure initiatives across hydropower projects, power transmission networks and road infrastructure.",
      "These engagements reflect Tributum's commitment to nation-building, international collaboration and sustainable economic development.",
    ],
  },
  {
    num: '03',
    title: 'Renewable Energy Development',
    category: 'Renewable Energy',
    location: 'Côte d’Ivoire | West Africa',
    metric: '75 MW',
    image: '/projects/solar-west-africa.jpg',
    framework: 'Utility-Scale Solar Photovoltaic Infrastructure',
    highlights: [
      '75 MW utility-scale solar generation capacity',
      'Strengthening West African grid resilience',
      'Long-term sustainable energy transition',
    ],
    paragraphs: [
      "Facilitated a utility-scale solar energy project in Côte d’Ivoire, contributing towards renewable energy development, sustainable infrastructure and the region's evolving energy landscape.",
    ],
  },
  {
    num: '04',
    title: 'Solar Energy Portfolio',
    category: 'Renewable Energy',
    location: 'India',
    metric: '350 MW+',
    image: '/projects/solar-india.jpg',
    framework: 'Multi-Site Solar Power Development',
    highlights: [
      'Over 350 MW aggregated solar capacity across India',
      'Supporting national renewable energy targets',
      'Commercial & institutional clean power infrastructure',
    ],
    paragraphs: [
      "Engagements across solar power projects aggregating over 350 MW in India, supporting the country's transition towards renewable energy and sustainable power infrastructure.",
    ],
  },
  {
    num: '05',
    title: 'International Trade & Energy Security',
    category: 'Global Trade',
    location: 'Global Markets | India',
    metric: 'Energy & Commodities',
    image: '/projects/energy-trade.jpg',
    framework: 'Cross-Border Commodity & Supply Chain Facilitation',
    highlights: [
      'Strategic trade in fertilisers, LPG, and petroleum products',
      'Supporting Government of India-linked requirements',
      'Strengthening national energy & agricultural security',
    ],
    paragraphs: [
      "Facilitating strategic cross-border trade in fertilisers, LPG and petroleum products, supporting India's national objectives of energy security, agricultural sustainability and essential commodity availability, including Government of India-linked requirements.",
    ],
  },
  {
    num: '06',
    title: 'Corporate & Structured Finance',
    category: 'Structured Finance',
    location: 'Domestic & International Markets',
    metric: 'USD 200 Million+',
    image: '/projects/structured-finance.jpg',
    framework: 'Domestic & Cross-Border Debt Syndication',
    highlights: [
      'Over USD 200 million in syndicated debt facilities',
      'Connecting enterprises with institutional capital',
      'Bespoke structured financing architecture',
    ],
    paragraphs: [
      'Successfully facilitated domestic and cross-border debt syndication aggregating over USD 200 million, connecting enterprises and projects with institutional capital through structured financing solutions.',
    ],
  },
  {
    num: '07',
    title: 'Urban Climate Infrastructure – AtmosPOLE™',
    category: 'Infrastructure',
    location: 'India | GCC Expansion',
    metric: 'USD 400 Million+',
    image: '/projects/atmospole-delhi.jpg',
    framework: 'Proprietary Climate Tech · Accel1 Inc. & IIT Roorkee',
    highlights: [
      'Large-scale deployment envisaged across NCT of Delhi',
      'Over USD 400 million capital deployment over 3 years',
      'Expansion roadmap across Indian states & GCC region',
    ],
    paragraphs: [
      'Strategically positioned Tributum Power Private Limited to undertake large-scale deployment of urban climate infrastructure across the National Capital Territory of Delhi, envisaging capital deployment exceeding USD 400 million over the next three years.',
      'Anchored in proprietary technology, international collaboration and institutional research, the initiative envisages expanding its footprint across other states of India and the GCC region.',
    ],
  },
];

export default function ProjectsShowcase() {
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [selected, setSelected] = useState<Project | null>(null);

  const filtered =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  return (
    <>
      {/* Interactive category filter */}
      <div className="mb-12 flex flex-wrap items-center gap-2.5">
        {CATEGORIES.map((cat) => {
          const isActive = cat === activeCategory;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-medium uppercase tracking-wider transition-all ${
                isActive
                  ? 'border-brand bg-brand text-white shadow-[0_8px_20px_-8px_rgba(209,26,34,0.7)]'
                  : 'border-line bg-white text-ink-2 hover:border-brand/40 hover:text-ink'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Zig-zag one-project-per-section layout */}
      <div className="space-y-12">
        {filtered.map((project, index) => {
          const photoLeft = index % 2 === 1;
          return (
            <article
              key={project.num}
              onClick={() => setSelected(project)}
              className="group grid cursor-pointer overflow-hidden rounded-2xl border border-line bg-white shadow-[0_8px_30px_-14px_rgba(12,21,39,0.08)] transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-[0_20px_40px_-18px_rgba(12,21,39,0.18)] lg:grid-cols-12"
            >
              {/* Content */}
              <div
                className={`flex flex-col justify-between p-7 sm:p-10 lg:col-span-6 ${
                  photoLeft ? 'lg:order-2' : 'lg:order-1'
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="font-display text-sm font-semibold text-brand">
                      {project.num}. {project.category}
                    </span>
                    {project.metric && (
                      <span className="rounded-full bg-brand/10 px-3.5 py-1 font-display text-xs font-semibold text-brand">
                        {project.metric}
                      </span>
                    )}
                  </div>

                  <h2 className="mt-4 font-display text-2xl text-ink transition-colors group-hover:text-brand sm:text-3xl">
                    {project.title}
                  </h2>

                  <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-ink-2">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-brand" />
                    {project.location}
                  </p>

                  <p className="mt-2 text-xs font-medium text-brand/90">{project.framework}</p>

                  <div className="mt-5 space-y-3 text-sm leading-relaxed text-ink-2 sm:text-base">
                    {project.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </div>

                <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-brand">
                  View Key Highlights
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
              </div>

              {/* Photo */}
              <div
                className={`relative min-h-[260px] overflow-hidden bg-ink/5 lg:col-span-6 lg:min-h-[360px] ${
                  photoLeft ? 'lg:order-1' : 'lg:order-2'
                }`}
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </article>
          );
        })}
      </div>

      {/* Detail modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-line bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-64 w-full">
              <Image
                src={selected.image}
                alt={selected.title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close project details"
                className="absolute right-4 top-4 rounded-full bg-black/50 p-2 text-white backdrop-blur-sm transition-colors hover:bg-black/80"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="absolute bottom-4 left-6 right-6 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <span className="text-xs font-medium uppercase tracking-wider text-white/80">
                    {selected.num} · {selected.category}
                  </span>
                  <h3 className="mt-1 font-display text-2xl text-white sm:text-3xl">
                    {selected.title}
                  </h3>
                </div>
                {selected.metric && (
                  <span className="rounded-full bg-brand px-3.5 py-1.5 font-display text-sm font-semibold text-white">
                    {selected.metric}
                  </span>
                )}
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-4">
                <p className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-ink-2">
                  <MapPin className="h-3.5 w-3.5 text-brand" />
                  {selected.location}
                </p>
                <span className="text-xs font-medium text-brand">{selected.framework}</span>
              </div>

              <div className="mt-5 space-y-4 text-base leading-relaxed text-ink-2">
                {selected.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              <div className="mt-6 rounded-xl border border-line bg-ink/[0.02] p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-ink">
                  Key Highlights
                </p>
                <ul className="mt-3 space-y-2">
                  {selected.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-sm text-ink-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
