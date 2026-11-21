import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import DarkSection from "@/components/DarkSection";
import PartnersMarquee from "@/components/PartnersMarquee";
import Reveal from "@/components/Reveal";
import Swoosh from "@/components/Swoosh";
import WorldMapClient from "@/components/WorldMapClient";
import { getMapData } from "@/lib/geo";
import { markets } from "@/data/markets";
import { companyPhotos, photos } from "@/data/photos";
import { approach, companies, companyById, industries, mission, site, vision, whoWeAre, whyUs } from "@/data/site";

/* Small label with a red rule, used above every heading */
function Label({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`flex items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.24em] ${light ? "text-white/80" : "text-ink"}`}>
      <span className="h-[2px] w-7 bg-brand" />
      {children}
    </p>
  );
}


export default function Home() {
  const power = companyById.power;
  const map = getMapData();

  return (
    <>
      {/* ═════════════ HERO CARD ═════════════ */}
      <section className="relative overflow-hidden rounded-[24px] sm:rounded-[32px] border border-line/60 bg-[radial-gradient(ellipse_80%_55%_at_50%_68%,rgba(147,197,253,0.38)_0%,rgba(191,219,254,0.18)_40%,transparent_75%),linear-gradient(180deg,#ffffff_0%,#f8fbff_50%,#edf5ff_100%)] lg:bg-[radial-gradient(ellipse_55%_65%_at_78%_42%,rgba(147,197,253,0.4)_0%,rgba(191,219,254,0.18)_42%,transparent_75%),linear-gradient(135deg,#ffffff_0%,#f8fbff_45%,#edf5ff_100%)] shadow-[0_25px_60px_-25px_rgba(12,30,58,0.12)]">
        <div className="relative mx-auto max-w-7xl px-5 pt-8 sm:px-8 lg:pb-12 lg:pt-12">
          <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10 xl:gap-14">
            {/* Left Column: text content */}
            <div className="flex flex-col justify-between lg:col-span-6 xl:col-span-6">
              <div>
                <div className="flex items-center gap-4">
                  <p className="text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-ink">{site.descriptor}</p>
                  <span className="h-px w-20 bg-ink/30" />
                </div>
                <h1 className="display mt-5 text-[2.5rem] text-ink sm:text-[3.2rem] lg:text-[3.6rem] xl:text-[4rem] leading-[1.06]">
                  Building Value.
                  <br />
                  Connecting Opportunities.
                  <br />
                  Enabling <em>Growth.</em>
                </h1>
                <p className="mt-5 max-w-lg border-l-2 border-brand pl-5 text-[0.95rem] leading-relaxed text-ink-2">
                  {site.summary}
                </p>
              </div>

              <div className="mt-7">
                <div className="flex flex-col gap-3 sm:flex-row">
                  <Link
                    href="/companies"
                    className="group inline-flex items-center justify-center gap-2 rounded-lg bg-brand px-6 py-3.5 text-sm font-medium text-white shadow-[0_12px_28px_-12px_rgba(209,26,34,0.9)] transition-colors hover:bg-brand-dark"
                  >
                    Explore Our Companies
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                  <Link
                    href="/about"
                    className="inline-flex items-center justify-center rounded-lg border border-ink/30 bg-white/60 px-6 py-3.5 text-sm font-medium text-ink backdrop-blur transition-colors hover:border-brand hover:text-brand"
                  >
                    About the Group
                  </Link>
                </div>
                <p className="mt-4 flex items-center gap-2.5 text-sm text-ink-2">
                  {/* <span className="flex h-4 w-4 items-center justify-center rounded-full border border-brand/40">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                  </span> */}
                  {/* One group. Four complementary businesses. */}
                </p>
              </div>
            </div>

            {/* Right Column: Partners portrait & names matching left column height equally */}
            <div className="flex flex-col items-center justify-between lg:col-span-6 xl:col-span-6">
              <div className="relative w-full max-w-[500px] aspect-[1052/722] sm:max-w-[580px] lg:max-w-none lg:flex-1 min-h-[300px] lg:min-h-[380px]">
                <Image
                  src={photos.hero}
                  alt="Tributum Group Partners and Leadership Team"
                  fill
                  priority
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-contain object-top pointer-events-none drop-shadow-[0_20px_40px_rgba(15,35,65,0.08)]"
                />
              </div>

              {/* Floating Partner Names & Roles (aligned to bottom of left column) */}
              <div className="w-full pt-2">
                <div className="grid grid-cols-3 gap-2 px-1 text-center sm:gap-4 sm:px-4">
                  <div>
                    <p className="font-display text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-ink sm:text-[0.76rem] lg:text-[0.82rem]">
                      Strategic Advisory
                    </p>
                    <p className="mt-0.5 text-[0.52rem] font-medium uppercase tracking-[0.12em] text-ink-2/70 sm:text-[0.58rem] lg:text-[0.62rem]">
                      Consultants
                    </p>
                  </div>
                  <div>
                    <p className="font-display text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-ink sm:text-[0.76rem] lg:text-[0.82rem]">
                      Managing Director
                    </p>
                    <p className="mt-0.5 text-[0.52rem] font-medium uppercase tracking-[0.12em] text-brand sm:text-[0.58rem] lg:text-[0.62rem]">
                      Tributum Group
                    </p>
                  </div>
                  <div>
                    <p className="font-display text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-ink sm:text-[0.76rem] lg:text-[0.82rem]">
                      Capital &amp; Trade
                    </p>
                    <p className="mt-0.5 text-[0.52rem] font-medium uppercase tracking-[0.12em] text-ink-2/70 sm:text-[0.58rem] lg:text-[0.62rem]">
                      Global Markets
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="relative border-t border-line/60 bg-white/70 backdrop-blur-xl">
          <dl className="mx-auto grid max-w-7xl grid-cols-2 px-5 sm:px-8 md:grid-cols-4">
            {[
              { k: "4", v: "Group Companies" },
              { k: `${industries.length}`, v: "Core Sectors" },
              { k: "Multi-country", v: "Market Presence" },
              { k: "One", v: "Integrated Group", accent: true },
            ].map((s, i) => (
              <div
                key={s.v}
                className={`py-6 md:py-7 ${i % 2 ? "border-l border-line pl-5 md:pl-8" : ""} ${i === 2 ? "border-t border-line md:border-l md:border-t-0 md:pl-8" : ""} ${i === 3 ? "border-t border-line md:border-t-0" : ""}`}
              >
                <dt
                  className={
                    s.accent
                      ? "font-accent text-3xl italic text-brand md:text-[2.1rem]"
                      : "font-display text-3xl text-ink md:text-[2.1rem]"
                  }
                >
                  {s.k}
                </dt>
                <dd className={`mt-0.5 text-sm ${s.accent ? "font-accent italic text-brand" : "text-ink-2"}`}>{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ═════════════ PARTNERS (auto-scrolling) — right after the hero ═════════════ */}
      <PartnersMarquee bordered={false} />

      {/* ═════════════ WHO WE ARE ═════════════ */}
      <section className="relative border-t border-ink/[0.08] py-20 md:py-24">
        <Swoosh className="-right-10 top-0 hidden h-full w-[45%] opacity-70 lg:block" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <Label>Who We Are</Label>
            <h2 className="display mt-6 text-4xl text-ink sm:text-5xl">
              A diversified
              <br />
              business <em>group.</em>
            </h2>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-4 lg:border-l lg:border-ink/15 lg:pl-10">
            <p className="leading-relaxed text-ink-2">{whoWeAre[0]}</p>
            <p className="mt-4 leading-relaxed text-ink-2/85">{whoWeAre[1]}</p>
            <Link href="/about" className="group mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-brand">
              More about the Group
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
          <Reveal delay={180} className="lg:col-span-4">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-[0_30px_60px_-35px_rgba(12,30,58,0.6)]">
              <Image src={photos.curved} alt="Curved glass facade" fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
              <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_10%_90%,rgba(209,26,34,0.35),transparent)]" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═════════════ OUR COMPANIES ═════════════ */}
      <section className="relative border-t border-ink/[0.08] py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <Label>Our Companies</Label>
            <h2 className="display mt-6 text-3xl text-ink sm:text-4xl lg:text-[2.9rem]">
              Four complementary businesses. <em>One connected vision.</em>
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {companies.map((c, i) => (
              <Reveal key={c.id} delay={i * 80}>
                <Link
                  href={`/companies/${c.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/80 bg-white/80 shadow-[0_20px_50px_-35px_rgba(12,30,58,0.55)] backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(12,30,58,0.6)]"
                >
                  <div className="relative h-44 overflow-hidden">
                    <Image
                      src={c.id === "power" ? photos.power : companyPhotos[c.id]}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <span className="font-display text-lg text-brand">0{i + 1}</span>
                    <h3 className="mt-1 text-lg font-medium leading-snug text-ink">{c.name}</h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-2/80">
                      {c.id === "power"
                        ? "An intelligent urban climate infrastructure platform and emerging renewable power opportunities."
                        : c.summary}
                    </p>
                    <ArrowUpRight className="mt-5 h-5 w-5 self-end text-brand transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═════════════ OUR APPROACH ═════════════ */}
      <section className="relative border-t border-ink/[0.08] py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-4">
            <Label>Our Approach</Label>
            <h2 className="display mt-6 text-4xl text-ink sm:text-[2.7rem]">
              From opportunity
              <br />
              to <em>lasting value.</em>
            </h2>
          </Reveal>
          <ol className="grid gap-8 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4 lg:gap-0 lg:border-l lg:border-ink/15">
            {approach.map((a, i) => (
              <Reveal as="li" key={a.title} delay={i * 90} className="relative lg:px-6">
                <span className="font-display text-3xl text-brand">0{i + 1}</span>
                <h3 className="mt-2 font-medium text-ink">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-2/80">{a.text}</p>
                {i < approach.length - 1 && (
                  <ArrowRight className="absolute right-0 top-3 hidden h-5 w-5 translate-x-1/2 text-ink/40 lg:block" strokeWidth={1.3} />
                )}
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ═════════════ VISION / MISSION ═════════════ */}
      <section className="relative border-t border-ink/[0.08] py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 md:grid-cols-2 md:gap-0">
          {[
            { t: "Our Vision", b: vision },
            { t: "Our Mission", b: mission },
          ].map((x, i) => (
            <Reveal key={x.t} delay={i * 120} className={i ? "md:border-l md:border-ink/15 md:pl-12" : "md:pr-12"}>
              <Label>{x.t}</Label>
              <p className="mt-5 font-display text-xl leading-snug text-ink md:text-[1.45rem]">{x.b}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ═════════════ ATMOSPOLE BANNER CARD ═════════════ */}
      <section className="relative py-6 md:py-10">
        <Reveal className="mx-auto max-w-7xl px-0 sm:px-4">
          <DarkSection className="rounded-[22px] sm:rounded-[28px]">
            <div className="grid items-center gap-8 px-6 py-10 sm:px-10 md:py-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <Label light>Tributum Power · AtmosPOLE™</Label>
                <h2 className="display mt-6 text-3xl sm:text-[2.6rem]">
                  Powering Smarter Cities. Advancing a Sustainable <em className="!text-[#ff5d63]">Energy Future.</em>
                </h2>
              </div>
              <div className="lg:col-span-4 lg:border-l lg:border-white/15 lg:pl-8">
                <p className="text-[0.95rem] leading-relaxed text-white/75">{power.focusAreas?.[0].text}</p>
                <Link
                  href={`/companies/${power.slug}`}
                  className="group mt-6 inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-white hover:text-ink"
                >
                  Discover Tributum Power
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </div>
              <div className="relative -mx-6 -mb-10 h-56 sm:-mx-10 md:-mb-12 lg:col-span-3 lg:m-0 lg:h-64">
                <Image
                  src="/atmospole/pole-street.jpg"
                  alt="AtmosPOLE unit in a residential street"
                  fill
                  sizes="(min-width: 1024px) 25vw, 100vw"
                  className="object-cover object-top [mask-image:linear-gradient(to_bottom,black_70%,transparent)] lg:rounded-2xl lg:[mask-image:none]"
                />
              </div>
            </div>
          </DarkSection>
        </Reveal>
      </section>

      {/* ═════════════ OUR PRESENCE ═════════════ */}
      <section className="relative py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-3">
            <Label>Our Presence</Label>
            <h2 className="display mt-6 text-4xl text-ink">
              A growing footprint <em>across markets.</em>
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-ink-2/85">
              Operating across India and key international markets, with a focus on trade, capital and
              infrastructure opportunities.
            </p>
            <Link href="/industries#presence" className="group mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-brand">
              Explore the map
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-6">
            <WorldMapClient data={map} compact />
          </Reveal>
          <Reveal delay={180} className="lg:col-span-3 lg:border-l lg:border-ink/15 lg:pl-8">
            <dl className="grid grid-cols-3 gap-4 lg:grid-cols-1 lg:gap-0 lg:divide-y lg:divide-ink/10">
              {[
                { k: `${markets.length}`, v: "Markets in focus" },
                { k: "Multiple", v: "Industry verticals" },
                { k: "Expanding", v: "Market presence" },
              ].map((s) => (
                <div key={s.v} className="lg:py-5 lg:first:pt-0">
                  <dt className="font-accent text-2xl italic text-brand sm:text-3xl">{s.k}</dt>
                  <dd className="mt-1 text-xs text-ink-2 sm:text-sm">{s.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* ═════════════ WHY TRIBUTUM ═════════════ */}
      <section className="relative border-t border-ink/[0.08] py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-4">
              <Label>Why Us</Label>
              <h2 className="display mt-6 text-4xl text-ink sm:text-[2.7rem]">
                Why <em>Tributum Group?</em>
              </h2>
            </div>
            <p className="leading-relaxed text-ink-2 lg:col-span-7 lg:col-start-6 lg:border-l lg:border-ink/15 lg:pl-8">{whyUs.intro}</p>
          </Reveal>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
            {whyUs.points.map((p, i) => (
              <Reveal key={p.title} delay={i * 80} className={`lg:px-6 ${i ? "lg:border-l lg:border-ink/10" : "lg:pl-0"}`}>
                <span className="font-display text-2xl text-brand">0{i + 1}</span>
                <h3 className="mt-2 font-medium text-ink">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-2/80">{p.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═════════════ INDUSTRIES ROW ═════════════ */}
      <section className="relative border-t border-ink/[0.08] py-14 md:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Label>Industries and Opportunities</Label>
          <ul className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-white/80 bg-ink/[0.08] sm:grid-cols-2 lg:grid-cols-5">
            {industries.map((ind, i) => (
              <li key={ind.title} className={industries.length % 2 === 1 && i === industries.length - 1 ? "sm:col-span-2 lg:col-span-1" : ""}>
                <Link
                  href="/industries"
                  className="group flex h-full items-start justify-between gap-4 bg-white/75 p-5 backdrop-blur transition-colors hover:bg-white"
                >
                  <span className="text-sm font-medium leading-snug text-ink">{ind.title}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-brand transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

    </>
  );
}
