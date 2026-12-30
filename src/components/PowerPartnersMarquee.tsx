'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ShieldCheck, X } from 'lucide-react';

const ITEMS = [
  {
    id: 'tech',
    logo: '/partners/accel1.png',
    label: 'Technology Partner',
    value: 'Accel1 Inc., USA',
    detail:
      'Joint venture and technology licensing partnership bringing advanced environmental engineering and modular urban climate infrastructure to India.',
  },
  {
    id: 'research',
    logo: '/partners/iit-roorkee.png',
    label: 'Research & Impact Assessment Partner',
    value: 'IIT Roorkee',
    detail:
      'Independent research collaboration and impact assessment validating environmental performance, air quality outcomes, and urban sustainability.',
  },
  {
    id: 'ip',
    logo: null,
    label: 'Intellectual Property',
    value: 'Patent Application Published | Trademarked',
    detail:
      'AtmosPOLE™ has achieved a formal intellectual property milestone with the publication of its patent application and registered trademark.',
  },
] as const;

export default function PowerPartnersMarquee() {
  const [selectedId, setSelectedId] = useState<(typeof ITEMS)[number]['id'] | null>(null);
  const selected = ITEMS.find((item) => item.id === selectedId) ?? null;

  return (
    <div className="border-y border-line bg-white/80 backdrop-blur-sm">
      <div
        className="overflow-hidden py-5"
        style={{
          WebkitMaskImage:
            'linear-gradient(to right, transparent, black 6%, black 94%, transparent)',
          maskImage: 'linear-gradient(to right, transparent, black 6%, black 94%, transparent)',
        }}
      >
        <div
          className={`flex w-max items-center gap-5 will-change-transform ${
            selected ? '[animation-play-state:paused]' : 'animate-[marquee_28s_linear_infinite]'
          } hover:[animation-play-state:paused]`}
        >
          {[...ITEMS, ...ITEMS, ...ITEMS].map((item, idx) => {
            const isSelected = selectedId === item.id;
            return (
              <button
                key={`${item.id}-${idx}`}
                type="button"
                onClick={() => setSelectedId(isSelected ? null : item.id)}
                className={`group flex shrink-0 cursor-pointer items-center gap-3.5 rounded-xl border px-5 py-3 text-left transition-all duration-200 ${
                  isSelected
                    ? 'border-brand bg-brand/[0.04] shadow-[0_8px_24px_-10px_rgba(209,26,34,0.28)]'
                    : 'border-line bg-white shadow-[0_4px_16px_-8px_rgba(12,21,39,0.1)] hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-[0_10px_24px_-10px_rgba(12,21,39,0.18)]'
                }`}
              >
                {item.logo ? (
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white p-1 ring-1 ring-line">
                    <Image
                      src={item.logo}
                      alt={item.value}
                      width={36}
                      height={36}
                      className="h-full w-full object-contain"
                    />
                  </span>
                ) : (
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors ${
                      isSelected
                        ? 'bg-brand text-white'
                        : 'bg-brand/10 text-brand group-hover:bg-brand group-hover:text-white'
                    }`}
                  >
                    <ShieldCheck className="h-5 w-5" />
                  </span>
                )}
                <div>
                  <span className="block text-[11px] font-medium uppercase tracking-wider text-ink-2">
                    {item.label}
                  </span>
                  <span className="block font-display text-sm font-medium text-ink">
                    {item.value}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {selected && (
        <div className="border-t border-line/70 bg-white/90 px-5 py-3.5 sm:px-8">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-sm">
              <span className="font-semibold text-brand">{selected.label}:</span>
              <span className="text-ink-2">{selected.detail}</span>
            </div>
            <button
              type="button"
              onClick={() => setSelectedId(null)}
              aria-label="Close detail"
              className="shrink-0 rounded-md p-1 text-ink-2 transition-colors hover:bg-ink/5 hover:text-ink"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.333%); }
        }
      `}</style>
    </div>
  );
}
