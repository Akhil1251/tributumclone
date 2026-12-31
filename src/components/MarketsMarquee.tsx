import type { CompanyId } from '@/data/site';
import { markets } from '@/data/markets';

const FLAGS: Record<string, string> = {
  India: '🇮🇳',
  Bangladesh: '🇧🇩',
  'Sri Lanka': '🇱🇰',
  Afghanistan: '🇦🇫',
  GCC: '🌍',
  Jordan: '🇯🇴',
  Syria: '🇸🇾',
  Germany: '🇩🇪',
  France: '🇫🇷',
  'Czech Republic': '🇨🇿',
  'United Kingdom': '🇬🇧',
  Mongolia: '🇲🇳',
  Vietnam: '🇻🇳',
  Cambodia: '🇰🇭',
  Indonesia: '🇮🇩',
  China: '🇨🇳',
  Egypt: '🇪🇬',
  Senegal: '🇸🇳',
  Ghana: '🇬🇭',
  "Côte d'Ivoire": '🇨🇮',
  Nigeria: '🇳🇬',
  Cameroon: '🇨🇲',
  Ethiopia: '🇪🇹',
  'DR Congo': '🇨🇩',
  Kenya: '🇰🇪',
  Uganda: '🇺🇬',
  Tanzania: '🇹🇿',
  Zambia: '🇿🇲',
  Botswana: '🇧🇼',
};

export default function MarketsMarquee({ companyId }: { companyId: CompanyId }) {
  const companyMarkets = markets.filter((m) => m.companies.includes(companyId));
  if (companyMarkets.length === 0) return null;

  return (
    <section className="py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 border-t border-line pt-10 md:flex-row md:items-center md:gap-10">
          <div className="shrink-0">
            <p className="eyebrow">Markets in Focus</p>
          </div>

          <div
            className="w-full flex-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            style={{
              WebkitMaskImage:
                'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
              maskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
            }}
          >
            <div className="flex w-max animate-[marketsMarquee_55s_linear_infinite] items-center gap-4 will-change-transform hover:[animation-play-state:paused]">
              {[...companyMarkets, ...companyMarkets].map((m, idx) => (
                <div
                  key={`${m.id}-${idx}`}
                  className="flex shrink-0 items-center gap-3 rounded-xl border border-line bg-white px-7 py-4 text-base font-medium text-ink shadow-[0_6px_20px_-10px_rgba(12,21,39,0.12)]"
                >
                  {m.name.includes('GCC') ? (
                    <img
                      src="/gcc-flag.svg"
                      alt="GCC flag"
                      className="h-5 w-7 rounded-sm object-cover ring-1 ring-black/10"
                    />
                  ) : m.name.toLowerCase().includes('afg') ? (
                    <img
                      src="/afghanistan-flag.jpg"
                      alt="Afghanistan flag"
                      className="h-6 w-6 rounded-full object-cover ring-1 ring-black/10"
                    />
                  ) : (
                    <span className="text-2xl leading-none" aria-hidden="true">
                      {FLAGS[m.name] ?? '🌐'}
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
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
