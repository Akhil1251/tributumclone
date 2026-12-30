import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import HomeHeroWithIntro from "@/components/HomeHeroWithIntro";
import InteractiveGroupBanner from "@/components/InteractiveGroupBanner";
import Reveal from "@/components/Reveal";
import Swoosh from "@/components/Swoosh";
import WorldMapClient from "@/components/WorldMapClient";
import { getMapData } from "@/lib/geo";
import { markets } from "@/data/markets";
import { companyPhotos, photos } from "@/data/photos";
import { approach, companies, industries, site, whoWeAre, whyUs } from "@/data/site";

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
  const map = getMapData();

  return (
    <>
      {/* ═════════════ INTRO + HERO CARD ═════════════ */}
      <HomeHeroWithIntro />

      {/* Stats bar */}
      <section className="relative mx-auto max-w-[1400px] border-t border-line/60 bg-white/70 backdrop-blur-xl">
          <dl className="mx-auto grid max-w-7xl grid-cols-2 px-5 sm:px-8 md:grid-cols-4">
            {[
              { num: "€325", unit: "M+", v: "International township project value" },
              { num: "425", unit: " MW+", v: "Solar energy project portfolio" },
              { num: "$200", unit: "M+", v: "Domestic & cross-border debt syndication" },
              { num: "$400", unit: "M+", v: "Proposed urban climate infrastructure investment" },
            ].map((s, i) => (
              <div
                key={s.v}
                className={`py-6 md:py-7 ${i % 2 ? "border-l border-line pl-5 md:pl-8" : ""} ${i === 2 ? "border-t border-line md:border-l md:border-t-0 md:pl-8" : ""} ${i === 3 ? "border-t border-line md:border-t-0" : ""}`}
              >
                <dt className="font-display text-3xl font-bold text-ink md:text-[2.1rem]">
                  {s.num}
                  <span className="text-brand">{s.unit}</span>
                </dt>
                <dd className="mt-0.5 text-sm text-ink-2">{s.v}</dd>
              </div>
            ))}
          </dl>
      </section>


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
                      src={companyPhotos[c.id]}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className={`transition-transform duration-700 group-hover:scale-105 ${c.id === "consultants" ? "object-contain object-bottom" : "object-cover object-center"}`}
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





      {/* ═════════════ INTERACTIVE GROUP PORTFOLIO BANNER ═════════════ */}
      <InteractiveGroupBanner />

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
                { k: "15+", v: "Markets in focus" },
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

      {/* Strategic Engagements Gallery */}
      <section className="border-t border-line/60 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <p className="eyebrow">Government &amp; Institutional Engagements</p>
            <h2 className="display mt-4 text-3xl sm:text-5xl">
              Engaging Leadership. <em>Enabling Development.</em>
            </h2>
            <div className="mt-5 max-w-3xl space-y-4 text-base leading-relaxed text-ink-2">
              <p>
                Tributum actively engages with government leadership, policymakers and institutional
                stakeholders to advance initiatives in sustainable infrastructure, environmental
                innovation, industrial development and economic growth.
              </p>
              <p>
                Through constructive dialogue and technology-led solutions, we endeavour to align
                our entrepreneurial initiatives with national and regional development priorities,
                fostering opportunities for public-private collaboration and sustainable
                development.
              </p>
            </div>
          </Reveal>
        </div>
        <div className="mt-12 grid w-full gap-6 px-4 md:grid-cols-3 md:px-8">
          {[
            {
              src: "/engagements/1.jpg",
              title: "Hon'ble Chief Minister of Delhi",
              subtitle: "Government of NCT of Delhi",
              desc: "Engagement on sustainable urban development and climate-resilient infrastructure initiatives.",
            },
            {
              src: "/engagements/2.jpg",
              title: "Hon'ble Shri T. G. Bharat Garu",
              subtitle: "Minister for Industries, Commerce & Food Processing, Government of Andhra Pradesh",
              desc: "Engagement on industrial investments, manufacturing and sustainable infrastructure development in Andhra Pradesh.",
            },
            {
              src: "/engagements/3.jpg",
              title: "Hon'ble Environment Minister of Delhi",
              subtitle: "Government of NCT of Delhi",
              desc: "Engagement on air pollution mitigation and AtmosPOLE™ urban climate infrastructure.",
            },
          ].map((item, i) => (
            <Reveal
              key={item.src}
              delay={i * 80}
              className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-[0_12px_32px_-16px_rgba(12,21,39,0.14)]"
            >
              <div className="relative aspect-[4/3.4] overflow-hidden bg-paper">
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl text-ink">{item.title}</h3>
                <p className="mt-1 text-xs font-medium text-brand">{item.subtitle}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink-2">{item.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

    </>
  );
}
