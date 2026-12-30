'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Image from 'next/image';
import { ArrowUpRight, X } from 'lucide-react';
import Reveal from '@/components/Reveal';

type Person = {
  name: string;
  role: string;
  photo: string;
  bio?: string;
};

type CompanyTeam = {
  id: 'consultants' | 'impex' | 'power' | 'capital';
  company: string;
  director: Person;
  members: Person[];
};

const FOUNDER: Person = {
  name: 'Ravi Rao',
  role: 'Founder & Managing Director',
  photo: '/team/Ravi Rao.png',
  bio: 'Provides strategic direction to the Group and leads relationships with partners, investors and institutions.',
};

const COMPANY_TEAMS: CompanyTeam[] = [
  {
    id: 'consultants',
    company: 'Tributum Consultants',
    director: {
      name: 'Vishal Mittal',
      role: 'Director',
      photo: '/team/Vishal Mittal.png',
      bio: 'Leads corporate advisory, strategic consulting, and cross-border business engagements.',
    },
    members: [],
  },
  {
    id: 'impex',
    company: 'Tributum Impex',
    director: {
      name: 'Vivek Kesarwani',
      role: 'Director',
      photo: '/team/Vivek Kesarwani.png',
      bio: 'Leads international trading, energy, commodities, and cross-border supply chain operations.',
    },
    members: [],
  },
  {
    id: 'power',
    company: 'Tributum Power',
    director: {
      name: 'Ravi Rao',
      role: 'Director',
      photo: '/team/Ravi Rao.png',
      bio: 'Leads sustainable urban climate infrastructure (AtmosPOLE™) and renewable power initiatives.',
    },
    members: [],
  },
  {
    id: 'capital',
    company: 'Unified Capital',
    director: {
      name: 'Kamleshwar Tyagi',
      role: 'Director',
      photo: '/team/Kamleshwar Tyagi.png',
      bio: 'Leads capital markets advisory, equity fundraising, pre-IPO investments, and debt syndication.',
    },
    members: [
      {
        name: 'Prashant Kumar',
        role: 'Consultant',
        photo: '/team/Prashant Kumar.png',
      },
    ],
  },
];

export default function TeamShowcase() {
  const searchParams = useSearchParams();
  const [selected, setSelected] = useState<CompanyTeam | null>(null);

  useEffect(() => {
    const companyParam = searchParams.get('company');
    if (companyParam) {
      const match = COMPANY_TEAMS.find((c) => c.id === companyParam);
      if (match) setSelected(match);
    }
  }, [searchParams]);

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
      {/* Founder profile */}
      <Reveal className="grid overflow-hidden rounded-3xl border border-line bg-white md:grid-cols-12">
        <div className="relative aspect-[4/3] bg-paper md:col-span-5 md:aspect-auto md:min-h-[380px]">
          <Image
            src={FOUNDER.photo}
            alt={FOUNDER.name}
            fill
            priority
            className="object-cover object-top"
          />
        </div>
        <div className="flex flex-col justify-center p-7 md:col-span-7 md:p-12">
          <p className="eyebrow">Tributum Group</p>
          <h2 className="display mt-5 text-3xl md:text-4xl">{FOUNDER.name}</h2>
          <p className="mt-2 font-accent text-lg italic text-brand">{FOUNDER.role}</p>
          <p className="mt-6 max-w-lg leading-relaxed text-muted">{FOUNDER.bio}</p>
        </div>
      </Reveal>

      {/* 4 Company cards */}
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {COMPANY_TEAMS.map((item, i) => (
          <Reveal
            key={item.id}
            delay={i * 80}
            className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-[0_8px_28px_-14px_rgba(12,21,39,0.1)] transition-all duration-300 hover:-translate-y-1 hover:border-brand/40"
          >
            <div className="relative aspect-[4/3.6] bg-paper">
              <Image
                src={item.director.photo}
                alt={item.director.name}
                fill
                className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand">
                  {item.company}
                </p>
                <h3 className="mt-2 font-display text-xl text-ink">{item.director.name}</h3>
                <p className="mt-0.5 text-sm text-ink-2">{item.director.role}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(item)}
                className="mt-5 inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-brand transition-colors hover:text-brand-dark"
              >
                See more
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </button>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Company team modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-line bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-line pb-4">
              <div>
                <p className="eyebrow">{selected.company}</p>
                <h3 className="mt-2 font-display text-2xl text-ink sm:text-3xl">
                  Leadership &amp; Team
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close team modal"
                className="rounded-full p-2 text-ink-2 transition-colors hover:bg-ink/5 hover:text-ink"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 space-y-6">
              {/* Founder */}
              <div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-brand">
                  Founder
                </p>
                <div className="flex items-center gap-4 rounded-xl border border-line bg-paper/50 p-4">
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-white">
                    <Image
                      src={FOUNDER.photo}
                      alt={FOUNDER.name}
                      fill
                      className="object-cover object-top"
                    />
                  </div>
                  <div>
                    <p className="font-display text-lg text-ink">{FOUNDER.name}</p>
                    <p className="text-sm text-brand">{FOUNDER.role}</p>
                  </div>
                </div>
              </div>

              {/* Director */}
              <div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-brand">
                  Director
                </p>
                <div className="flex items-center gap-4 rounded-xl border border-line bg-white p-4">
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-paper">
                    <Image
                      src={selected.director.photo}
                      alt={selected.director.name}
                      fill
                      className="object-cover object-top"
                    />
                  </div>
                  <div>
                    <p className="font-display text-lg text-ink">{selected.director.name}</p>
                    <p className="text-sm text-ink-2">{selected.director.role}</p>
                  </div>
                </div>
              </div>

              {/* Team */}
              {selected.members.length > 0 && (
                <div>
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-brand">
                    Team
                  </p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {selected.members.map((m) => (
                      <div
                        key={m.name}
                        className="flex items-center gap-4 rounded-xl border border-line bg-white p-4"
                      >
                        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-paper">
                          <Image
                            src={m.photo}
                            alt={m.name}
                            fill
                            className="object-cover object-top"
                          />
                        </div>
                        <div>
                          <p className="font-display text-base text-ink">{m.name}</p>
                          <p className="text-xs text-ink-2">{m.role}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
