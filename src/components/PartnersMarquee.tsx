import Image from "next/image";
import Reveal from "./Reveal";
import { partners, type Partner } from "@/data/partners";

/* ------------------------------------------------------------------
   "In good company" — partner logos scrolling right → left.
   - pauses on hover / keyboard focus
   - logos sit in greyscale and come to colour on hover
   - hidden in production until real partners are listed in data/partners.ts
------------------------------------------------------------------- */

const isDev = process.env.NODE_ENV === "development";
const PLACEHOLDERS: Partner[] = Array.from({ length: 8 }, (_, i) => ({
  name: `Partner ${String(i + 1).padStart(2, "0")}`,
  relation: "Placeholder — add real partner",
}));

function Tile({ p, placeholder }: { p: Partner; placeholder: boolean }) {
  const inner = (
    <div
      className={`group/tile relative flex h-20 w-44 shrink-0 items-center justify-center rounded-xl border bg-white/85 px-6 shadow-[0_12px_30px_-24px_rgba(12,30,58,0.6)] backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/30 hover:bg-white sm:h-24 sm:w-52 ${
        placeholder ? "border-dashed border-ink/20" : "border-white/80"
      }`}
    >
      {p.logo ? (
        <Image
          src={p.logo}
          alt={p.name}
          width={180}
          height={60}
          className="max-h-10 w-auto object-contain opacity-70 grayscale transition duration-300 group-hover/tile:opacity-100 group-hover/tile:grayscale-0 sm:max-h-12"
        />
      ) : (
        <span
          className={`text-center font-display text-base leading-tight ${placeholder ? "text-ink/35" : "text-ink-2"}`}
        >
          {p.name}
        </span>
      )}
      {p.relation && (
        <span className="pointer-events-none absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-ink px-2.5 py-0.5 text-[0.62rem] text-white opacity-0 transition-opacity group-hover/tile:opacity-100">
          {p.relation}
        </span>
      )}
    </div>
  );
  return p.url ? (
    <a href={p.url} target="_blank" rel="noopener noreferrer" aria-label={p.name} className="rounded-xl focus-visible:outline-2 focus-visible:outline-brand">
      {inner}
    </a>
  ) : (
    inner
  );
}

export default function PartnersMarquee({
  title = (
    <>
      In good <em>company.</em>
    </>
  ),
  eyebrow = "Partners & Associates",
  bordered = true,
}: {
  title?: React.ReactNode;
  eyebrow?: string;
  /** top divider line — off when the strip sits directly under the hero card */
  bordered?: boolean;
}) {
  const placeholder = partners.length === 0;
  if (placeholder && !isDev) return null; // never ship placeholder logos
  const list = placeholder ? PLACEHOLDERS : partners;

  // repeat short lists so the strip is always wider than the screen, then double it for a seamless loop
  const repeat = Math.max(1, Math.ceil(10 / list.length));
  const row = Array.from({ length: repeat }, () => list).flat();
  const duration = Math.max(25, row.length * 4.5); // seconds — constant speed regardless of count

  return (
    <section className={`relative py-14 md:py-16 ${bordered ? "border-t border-ink/[0.08]" : ""}`}>
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12">
        <Reveal className="min-w-0 lg:col-span-4 xl:col-span-3">
          <p className="flex items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-ink">
            <span className="h-[2px] w-7 bg-brand" />
            {eyebrow}
          </p>
          <h2 className="display mt-6 text-4xl text-ink">{title}</h2>
          <p className="mt-4 text-sm leading-relaxed text-ink-2/80">
            The consulting, financial and industry partners we work alongside.
          </p>
          {placeholder && (
            <p className="mt-4 rounded-lg border border-dashed border-brand/40 bg-brand-soft/60 px-3 py-2 text-xs text-brand">
              Development preview — add real partners in <code className="break-all">src/data/partners.ts</code>. This section is hidden on the
              live site until then.
            </p>
          )}
        </Reveal>

        <div className="relative min-w-0 lg:col-span-8 xl:col-span-9 lg:border-l lg:border-ink/15 lg:pl-8">
          <div
            className="partners-track group/track relative overflow-hidden py-4 [mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)]"
          >
            <div
              className="partners-marquee flex w-max group-hover/track:[animation-play-state:paused] group-focus-within/track:[animation-play-state:paused]"
              style={{ animationDuration: `${duration}s` }}
            >
              {[0, 1].map((copy) => (
                <ul key={copy} className="flex shrink-0 gap-5 pr-5" aria-hidden={copy === 1 || undefined}>
                  {row.map((p, i) => (
                    <li key={`${copy}-${i}`} {...(copy === 1 ? { inert: true } : {})}>
                      <Tile p={p} placeholder={placeholder} />
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
