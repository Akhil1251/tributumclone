import Image from "next/image";
import CompanyIcon from "./CompanyIcon";
import Reveal from "./Reveal";
import { companyById, connections, whoWeAre } from "@/data/site";

/* "How the companies connect" — four companies around the Group, with example pairings. */
export default function Connections() {
  // diamond positions (percent) — top, right, bottom, left
  const pos = {
    consultants: { x: 50, y: 10 },
    capital: { x: 90, y: 50 },
    power: { x: 50, y: 90 },
    impex: { x: 10, y: 50 },
  } as const;

  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <div className="relative mx-auto aspect-square w-full max-w-[420px]">
            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden>
              <circle cx="50" cy="50" r="40" fill="none" stroke="#111" strokeOpacity=".12" strokeDasharray=".6 1.6" strokeWidth=".35" />
              {connections.map((c) => (
                <line
                  key={c.title}
                  x1={pos[c.from].x}
                  y1={pos[c.from].y}
                  x2={pos[c.to].x}
                  y2={pos[c.to].y}
                  stroke="#c8161d"
                  strokeOpacity=".45"
                  strokeWidth=".35"
                />
              ))}
              {Object.values(pos).map((p, i) => (
                <line key={i} x1="50" y1="50" x2={p.x} y2={p.y} stroke="#111" strokeOpacity=".15" strokeWidth=".3" strokeDasharray="1 1.2" />
              ))}
            </svg>
            <div className="absolute left-1/2 top-1/2 flex h-[22%] w-[22%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-lg ring-1 ring-line">
              <Image src="/logo-mark.png" alt="Tributum Group" width={64} height={64} className="h-1/2 w-1/2" />
            </div>
            {(Object.keys(pos) as (keyof typeof pos)[]).map((id) => {
              const c = companyById[id];
              return (
                <div
                  key={id}
                  className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
                  style={{ left: `${pos[id].x}%`, top: `${pos[id].y}%` }}
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand text-white shadow-md sm:h-14 sm:w-14">
                    <CompanyIcon id={id} className="h-5 w-5 sm:h-6 sm:w-6" />
                  </span>
                  <span className="mt-2 whitespace-nowrap rounded-full bg-white/80 backdrop-blur px-2 text-[0.62rem] uppercase tracking-[0.14em] text-ink-2 sm:text-[0.68rem]">
                    {c.vertical}
                  </span>
                </div>
              );
            })}
          </div>
        </Reveal>

        <div className="lg:col-span-6 lg:col-start-7">
          <Reveal>
            <p className="eyebrow">Group Synergy</p>
            <h2 className="display mt-5 text-4xl sm:text-5xl">
              One engagement can draw on <em>several capabilities.</em>
            </h2>
            <p className="mt-5 max-w-lg leading-relaxed text-ink-2/80">{whoWeAre[0]}</p>
            <p className="mt-4 max-w-lg leading-relaxed text-ink-2/80">{whoWeAre[1]}</p>
          </Reveal>
          <ul className="mt-10 divide-y divide-line border-y border-line">
            {connections.map((c, i) => (
              <Reveal as="li" key={c.title} delay={i * 80} className="grid gap-2 py-5 sm:grid-cols-[180px_1fr] sm:gap-6">
                <span className="flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-brand">
                  {companyById[c.from].short.replace("Tributum ", "")}
                  <span aria-hidden>↔</span>
                  {companyById[c.to].short.replace("Tributum ", "")}
                </span>
                <div>
                  <p className="font-display text-lg">{c.title}</p>
                  <p className="mt-1 text-sm text-muted">{c.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
          <p className="mt-4 text-xs text-muted">Illustrative examples of how capabilities complement one another.</p>
        </div>
      </div>
    </section>
  );
}
