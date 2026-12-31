"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import CompanyIcon from "./CompanyIcon";
import { companies, companyById, type CompanyId } from "@/data/site";
import { regions } from "@/data/markets";
import type { MapData } from "@/lib/geo";

const W = 1000;
const H = 560;

export default function WorldMapClient({ data, compact = false }: { data: MapData; compact?: boolean }) {
  const [filter, setFilter] = useState<CompanyId | "all">("all");
  const [active, setActive] = useState<string | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const windowH = window.innerHeight || (typeof document !== "undefined" ? document.documentElement.clientHeight : 800);
    if (rect.top <= windowH + 100) {
      el.classList.add("map-visible");
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("map-visible");
          io.disconnect();
        }
      },
      { threshold: 0.05, rootMargin: "80px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const inFilter = (companiesOf: CompanyId[]) =>
    filter === "all" ? companiesOf.length > 0 : companiesOf.includes(filter);

  const visibleCount = useMemo(
    () => data.markets.filter((m) => inFilter(m.companies)).length,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [filter, data.markets],
  );

  const activeMarket = data.markets.find((m) => m.id === active) ?? null;

  return (
    <div>
      {/* Company filter */}
      <div className={`${compact ? "hidden" : ""} -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0 [scrollbar-width:none]`}>
        <FilterChip selected={filter === "all"} onClick={() => setFilter("all")}>
          All companies
        </FilterChip>
        {companies.map((c) => (
          <FilterChip key={c.id} selected={filter === c.id} onClick={() => setFilter(c.id)}>
            <CompanyIcon id={c.id} className="h-3.5 w-3.5" />
            {c.short}
          </FilterChip>
        ))}
      </div>

      <div className={compact ? "" : "mt-6 grid gap-8 lg:grid-cols-12"}>
        {/* Map */}
        <div
          ref={wrapRef}
          className={`relative self-start overflow-hidden rounded-3xl ${compact ? "" : "border border-line bg-paper/80 backdrop-blur lg:col-span-8"}`}
          onMouseLeave={() => setActive(null)}
        >
          {!compact && (
            <div className="flex items-baseline gap-3 px-5 pt-5 sm:absolute sm:left-6 sm:top-6 sm:z-10 sm:block sm:p-0">
              <p className="font-display text-4xl text-brand sm:text-5xl">{visibleCount}</p>
              <p className="mt-1 text-[0.65rem] uppercase tracking-[0.2em] text-muted">Markets in focus</p>
            </div>
          )}

          <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" role="img" aria-label="Map of Tributum Group markets">
            <g>
              {data.base.map((d, i) => (
                <path key={i} d={d} fill="#d6dfeb" stroke="#f4f7fb" strokeWidth={0.6} />
              ))}
            </g>

            {/* Highlighted markets */}
            <g>
              {data.markets.map((m, idx) => {
                const on = inFilter(m.companies);
                const isActive = active === m.id;
                return (
                  <path
                    key={`${m.id}-${idx}`}
                    d={m.d}
                    fill={isActive ? "#d11a22" : on ? "#163a6e" : "#b9c8dc"}
                    fillOpacity={on ? (isActive ? 1 : 0.88) : 0.7}
                    stroke="#f4f7fb"
                    strokeWidth={0.6}
                    className="cursor-pointer transition-[fill,fill-opacity] duration-300"
                    onMouseEnter={() => setActive(m.id)}
                    onClick={() => setActive(m.id)}
                  >
                    <title>{m.name}</title>
                  </path>
                );
              })}
            </g>

            {/* Arcs from India */}
            <g fill="none">
              {data.markets.map(
                (m) =>
                  m.arc && (
                    <path
                      key={m.id}
                      d={m.arc}
                      pathLength={1}
                      className="arc"
                      stroke="#d11a22"
                      strokeOpacity={inFilter(m.companies) ? (active === m.id ? 0.7 : 0.18) : 0}
                      strokeWidth={active === m.id ? 1.4 : 0.8}
                      style={{ transition: "stroke-dashoffset 1.6s ease-out, stroke-opacity .3s" }}
                    />
                  ),
              )}
            </g>

            {/* City pins */}
            <g>
              {data.markets
                .filter((m) => m.coords && inFilter(m.companies))
                .map((m) => (
                  <g
                    key={m.id}
                    transform={`translate(${m.point[0]},${m.point[1]})`}
                    className="cursor-pointer"
                    onMouseEnter={() => setActive(m.id)}
                    onClick={() => setActive(m.id)}
                  >
                    {m.hq && <circle r={3} fill="#d11a22" className="pulse" />}
                    <circle r={m.hq ? 5.5 : 3.6} fill="#d11a22" stroke="#fff" strokeWidth={1.4} />
                    {m.hq && <circle r={2.2} fill="#fff" />}
                  </g>
                ))}
            </g>

            {/* HQ label */}
            <g transform={`translate(${data.hq[0] + 10},${data.hq[1] + 4})`} pointerEvents="none">
              <text fontSize={12} fontWeight={600} fill="#0c1e3a" style={{ letterSpacing: "0.12em" }}>
                INDIA · HQ
              </text>
            </g>
          </svg>

          {/* Mobile detail panel (tap a country) */}
          <div className="border-t border-line bg-white px-5 py-4 sm:hidden">
            {activeMarket ? (
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[0.6rem] uppercase tracking-[0.18em] text-muted">{activeMarket.region}</p>
                  <p className="font-display text-lg leading-tight">{activeMarket.name}</p>
                  {activeMarket.city && <p className="text-xs text-muted">{activeMarket.city}</p>}
                </div>
                <ul className="space-y-1 text-right">
                  {activeMarket.companies.map((id) => (
                    <li key={id} className="flex items-center justify-end gap-1.5 text-xs text-ink-2">
                      {companyById[id].short}
                      <CompanyIcon id={id} className="h-3.5 w-3.5 text-brand" />
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <p className="text-xs text-muted">Tap a highlighted country to see which companies are active there.</p>
            )}
          </div>

          {/* Tooltip */}
          {activeMarket && (
            <div
              className="pointer-events-none absolute z-20 hidden w-60 sm:block -translate-x-1/2 -translate-y-[calc(100%+14px)] rounded-xl border border-line bg-white p-4 shadow-xl"
              style={{
                left: `${Math.min(Math.max((activeMarket.point[0] / W) * 100, 16), 84)}%`,
                top: `${Math.max((activeMarket.point[1] / H) * 100, 38)}%`,
              }}
            >
              <p className="text-[0.62rem] uppercase tracking-[0.18em] text-muted">{activeMarket.region}</p>
              <p className="mt-1 font-display text-lg leading-tight">{activeMarket.name}</p>
              {activeMarket.city && <p className="text-xs text-muted">{activeMarket.city}</p>}
              <ul className="mt-3 space-y-1.5 border-t border-line pt-3">
                {activeMarket.companies.map((id) => (
                  <li key={id} className="flex items-center gap-2 text-xs text-ink-2">
                    <CompanyIcon id={id} className="h-3.5 w-3.5 text-brand" />
                    {companyById[id].short}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className={`${compact ? "hidden" : "flex"} flex-wrap items-center gap-x-5 gap-y-2 border-t border-line bg-white/60 px-5 py-3 text-[0.7rem] text-muted sm:px-6`}>
            <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-sm bg-[#163a6e]" /> Active market</span>
            <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-brand" /> Key city</span>
            <span className="hidden sm:inline">Tap or hover a country for details</span>
          </div>
        </div>

        {/* Region list */}
        <div className={`${compact ? "hidden" : "grid"} grid-cols-2 gap-x-6 gap-y-7 sm:grid-cols-3 lg:col-span-4 lg:grid-cols-1 lg:gap-y-6`}>
          {regions.map((r) => {
            const rawItems = data.markets.filter((m) => m.region === r && inFilter(m.companies));
            const items = rawItems.filter((m, i, arr) => arr.findIndex((x) => x.name === m.name) === i);
            if (!items.length) return null;
            return (
              <div key={r}>
                <p className="flex items-baseline justify-between border-b border-line pb-2 text-[0.68rem] uppercase tracking-[0.18em] text-muted">
                  {r}
                  <span className="font-display text-sm normal-case tracking-normal text-brand">{items.length}</span>
                </p>
                <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1.5">
                  {items.map((m) => (
                    <li key={m.id}>
                      <button
                        type="button"
                        onMouseEnter={() => setActive(m.id)}
                        onMouseLeave={() => setActive(null)}
                        onFocus={() => setActive(m.id)}
                        onBlur={() => setActive(null)}
                        className={`text-sm transition-colors ${active === m.id ? "text-brand" : "text-ink-2 hover:text-brand"}`}
                      >
                        {m.name}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function FilterChip({
  selected,
  onClick,
  children,
}: {
  selected: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm transition-colors ${
        selected ? "border-ink bg-ink text-white" : "border-line bg-white text-ink-2 hover:border-brand hover:text-brand"
      }`}
    >
      {children}
    </button>
  );
}
