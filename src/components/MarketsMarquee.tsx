import type { CompanyId } from '@/data/site';

type MarketItem = {
  name: string;
  flag: string;
};

const COMPANY_MARKETS: Record<CompanyId, MarketItem[]> = {
  consultants: [
    { name: 'Germany', flag: '🇩🇪' },
    { name: 'United Kingdom', flag: '🇬🇧' },
    { name: 'USA', flag: '🇺🇸' },
    { name: 'France', flag: '🇫🇷' },
    { name: 'Tanzania', flag: '🇹🇿' },
    { name: 'Senegal', flag: '🇸🇳' },
  ],
  capital: [
    { name: 'India', flag: '🇮🇳' },
    { name: 'UK', flag: '🇬🇧' },
    { name: 'USA', flag: '🇺🇸' },
    { name: 'GCC', flag: '🌍' },
  ],
  impex: [
    { name: 'India', flag: '🇮🇳' },
    { name: 'Bangladesh', flag: '🇧🇩' },
    { name: 'Sri Lanka', flag: '🇱🇰' },
    { name: 'GCC', flag: '🌍' },
    { name: 'Jordan', flag: '🇯🇴' },
    { name: 'Morocco', flag: '🇲🇦' },
    { name: 'Egypt', flag: '🇪🇬' },
    { name: 'Senegal', flag: '🇸🇳' },
  ],
  power: [
    { name: 'India', flag: '🇮🇳' },
    { name: 'GCC', flag: '🌍' },
    { name: 'UK', flag: '🇬🇧' },
    { name: 'USA', flag: '🇺🇸' },
  ],
};

export default function MarketsMarquee({ companyId }: { companyId: CompanyId }) {
  const markets = COMPANY_MARKETS[companyId] ?? [];
  if (markets.length === 0) return null;

  return (
    <section className="py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 border-t border-line pt-10 md:flex-row md:items-center md:gap-10">
          <div className="shrink-0">
            <p className="eyebrow">Markets in Focus</p>
          </div>

          <div
            className="w-full flex-1 overflow-hidden"
            style={{
              WebkitMaskImage:
                'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
              maskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
            }}
          >
            <div className="flex w-max animate-[marketsMarquee_22s_linear_infinite] items-center gap-4 will-change-transform hover:[animation-play-state:paused]">
              {[...markets, ...markets, ...markets].map((m, idx) => (
                <div
                  key={`${m.name}-${idx}`}
                  className="flex shrink-0 items-center gap-3 rounded-xl border border-line bg-white px-7 py-4 text-base font-medium text-ink shadow-[0_6px_20px_-10px_rgba(12,21,39,0.12)]"
                >
                  {m.name === 'GCC' ? (
                    <img
                      src="/gcc-flag.svg"
                      alt="GCC flag"
                      className="h-5 w-7 rounded-sm object-cover ring-1 ring-black/10"
                    />
                  ) : (
                    <span className="text-2xl leading-none" aria-hidden="true">
                      {m.flag}
                    </span>
                  )}
                  <span>{m.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes marketsMarquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.333%); }
        }
      `}</style>
    </section>
  );
}
