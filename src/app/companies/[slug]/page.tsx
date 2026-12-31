import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import ArrowLink from "@/components/ArrowLink";
import AtmosPoleSections from "@/components/AtmosPoleSections";
import PowerPartnersMarquee from "@/components/PowerPartnersMarquee";
import PowerFieldGallery from "@/components/PowerFieldGallery";
import MarketsMarquee from "@/components/MarketsMarquee";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";
import { companies, companyById, ipoStages } from "@/data/site";
import { markets } from "@/data/markets";
import { companyPhotos } from "@/data/photos";
import DarkSection from "@/components/DarkSection";

/* Grid spans so the last row of a 2-col (sm) / 3-col (lg, on a 6-track grid) layout always fills the width */
function fillSpan(i: number, n: number) {
  const smLast = n % 2 === 1 && i === n - 1 ? "sm:col-span-2" : "";
  const r = n % 3;
  let lg = "lg:col-span-2";
  if (r === 2 && i >= n - 2) lg = "lg:col-span-3";
  if (r === 1 && i === n - 1) lg = "lg:col-span-6";
  return `${smLast} ${lg}`;
}

export function generateStaticParams() {
  return companies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = companies.find((x) => x.slug === slug);
  return c ? { title: c.name, description: c.summary } : {};
}

export default async function CompanyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const index = companies.findIndex((x) => x.slug === slug);
  if (index === -1) notFound();
  const c = companies[index];
  const next = companies[(index + 1) % companies.length];
  const prev = companies[(index - 1 + companies.length) % companies.length];
  const companyMarkets = markets.filter((m) => m.companies.includes(c.id));

  return (
    <>
      {/* Hero — light card with the company photo, matching the home hero */}
      <section className="relative overflow-hidden rounded-[22px] bg-white/40 shadow-[0_40px_80px_-60px_rgba(12,30,58,0.6)] ring-1 ring-white/70 sm:rounded-[28px]">
        <div
          className={`relative h-[220px] [mask-image:linear-gradient(to_bottom,black_55%,transparent)] sm:h-[300px] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto ${c.id === "consultants"
            ? "lg:w-[46%] lg:[mask-image:linear-gradient(to_right,transparent,black_12%)]"
            : "lg:w-[55%] lg:[mask-image:linear-gradient(to_right,transparent,black_40%)]"
            }`}
        >
          <Image
            src={companyPhotos[c.id]}
            alt=""
            fill
            priority
            sizes="(min-width: 1024px) 55vw, 100vw"
            className={
              c.id === "consultants"
                ? "object-contain object-bottom lg:object-right-bottom mix-blend-multiply"
                : "object-cover"
            }
          />
          {c.id !== "consultants" && (
            <div className="absolute inset-0 bg-[linear-gradient(200deg,transparent_50%,rgba(12,30,58,0.25)_100%)]" />
          )}
        </div>

        <div className="relative mx-auto max-w-7xl px-5 pb-12 pt-4 sm:px-8 lg:pb-16 lg:pt-10">
          <div className="max-w-[620px]">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-muted">
              <Link href="/" className="hover:text-brand">Home</Link><span>/</span>
              <Link href="/companies" className="hover:text-brand">Our Companies</Link><span>/</span>
              <span className="text-ink">{c.short}</span>
            </nav>
            <div className="mt-8 inline-flex rounded-2xl bg-white px-5 py-4 shadow-[0_16px_40px_-24px_rgba(12,30,58,0.5)] ring-1 ring-line lg:mt-12">
              <Image src={c.logo} alt={`${c.short} logo`} width={560} height={170} className="h-10 w-auto sm:h-12" priority />
            </div>
            <p className="mt-8 flex items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-ink">
              <span className="h-[2px] w-7 bg-brand" />
              0{index + 1} · {c.vertical}
            </p>
            <h1 className="display mt-5 text-3xl text-ink sm:text-4xl lg:whitespace-nowrap lg:text-[2.35rem]">
              {c.name}
            </h1>
            {c.id === "power" && (
              <p className="mt-3 text-sm font-medium text-ink-2 sm:text-base">
                A joint venture enterprise of Tributum Impex LLP India and Accel1 Inc.USA
              </p>
            )}
            <p className="mt-5 border-l-2 border-brand pl-5 font-accent text-xl italic text-ink-2 md:text-2xl">{c.headline}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-2 rounded-lg bg-brand px-6 py-3.5 text-sm font-medium text-white shadow-[0_12px_28px_-12px_rgba(209,26,34,0.9)] transition-colors hover:bg-brand-dark"
              >
                Enquire with {c.short}
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/companies"
                className="inline-flex items-center justify-center rounded-lg border border-ink/30 bg-white/60 px-6 py-3.5 text-sm font-medium text-ink backdrop-blur transition-colors hover:border-brand hover:text-brand"
              >
                All Companies
              </Link>
            </div>
          </div>
        </div>
      </section>

      {c.id === "power" && <PowerPartnersMarquee />}

      {/* Overview + services */}
      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow">Overview</p>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-muted md:text-lg">
              {c.id === "consultants" && (
                  <p className="text-center font-bold uppercase tracking-wide text-ink">
                    WE BELIEVE THAT CONSULTING IS ONLY AS GOOD AS
                    <br />
                    THE RESULTS IT DELIVERS.
                  </p>
              )}
                  {c.intro.map((p) => <p key={p}>{p}</p>)}
                  {c.id === "power" && (
                    <div className="mt-8 space-y-4 border-t border-line pt-8">
                      <p className="eyebrow">Innovation &amp; Intellectual Property</p>
                      <h3 className="font-display text-2xl text-ink">
                        AtmosPOLE™ — Engineering the Future of Urban Living
                      </h3>
                      <p>
                        AtmosPOLE™, an intelligent urban climate infrastructure platform, has achieved a
                        significant intellectual property milestone with the formal publication of its
                        patent application.
                      </p>
                      <p>
                        Combining environmental engineering, intelligent infrastructure and sustainable
                        urban solutions, AtmosPOLE™ reflects Tributum&apos;s commitment to
                        technology-led innovation and responsible enterprise.
                      </p>
                      <div className="space-y-2 pt-2 text-sm text-ink">
                        <p><strong className="font-semibold">Technology Partner:</strong> Accel1 Inc., USA</p>
                        <p><strong className="font-semibold">Research &amp; Impact Assessment Partner:</strong> IIT Roorkee</p>
                        <p><strong className="font-semibold">Intellectual Property:</strong> Patent Application Published | Trademarked</p>
                      </div>
                    </div>
                  )}
                </div>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-5">
            <div className="rounded-3xl rounded-tl-[4rem] border border-line bg-paper p-7 md:p-9">
              <p className="text-xs uppercase tracking-[0.2em] text-muted">Service Areas</p>
              <ul className="mt-6 space-y-4">
                {c.services.map((s) => (
                  <li key={s} className="flex gap-3 text-[0.95rem] text-ink-2">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                      <Check className="h-3 w-3" strokeWidth={2.5} />
                    </span>
                    {s}
                  </li>
                ))}
              </ul>
              <ArrowLink href="/contact" className="mt-8 w-full justify-center">Enquire with {c.short}</ArrowLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Detailed capabilities */}
      {c.serviceDetails && (
        <section className="border-t border-ink/[0.06] py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal className="max-w-2xl">
              <p className="eyebrow">Capabilities</p>
              <h2 className="display mt-5 text-4xl sm:text-5xl">
                {c.id === "capital" ? <>The architecture <em>of capital.</em></> : <>Considered advice, <em>practical outcomes.</em></>}
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-6">
              {c.serviceDetails.map((d, i, all) => (
                <Reveal key={d.title} delay={i * 70} className={`group bg-white p-7 transition-colors hover:bg-paper md:p-8 ${fillSpan(i, all.length)}`}>
                  <span className="font-display text-4xl text-brand/20 transition-colors group-hover:text-brand/50">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-5 font-display text-xl">{d.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{d.text}</p>
                </Reveal>
              ))}
            </div>
            {c.id === "capital" && (
              <p className="mt-6 text-xs text-muted">
                Services are offered in line with the firm&apos;s capabilities and subject to applicable regulatory requirements.
              </p>
            )}
          </div>
        </section>
      )}

      {/* IPO pathway (Unified Capital) */}
      {c.id === "capital" && (
        <DarkSection className="py-20 md:py-28">

          <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal className="max-w-2xl">
              <p className="eyebrow !text-[#ff5d63]">IPO &amp; Pre-IPO</p>
              <h2 className="display mt-5 text-4xl sm:text-5xl">
                From private company <em className="!text-[#ff5d63]">to public market.</em>
              </h2>
              <p className="mt-5 text-white/60">
                An orderly path of preparation, readiness, diligence, documentation and transaction processes.
              </p>
            </Reveal>
            <ol className="relative mt-14 grid gap-8 md:grid-cols-6 md:gap-4">
              <span className="absolute left-[11px] top-3 bottom-3 w-px bg-white/15 md:left-0 md:right-0 md:top-[11px] md:bottom-auto md:h-px md:w-auto" aria-hidden />
              {ipoStages.map((s, i) => (
                <Reveal as="li" key={s.title} delay={i * 90} className="relative pl-12 md:pl-0 md:pt-12">
                  <span
                    className={`absolute left-0 top-0 flex h-6 w-6 items-center justify-center rounded-full border ${i === ipoStages.length - 1 ? "border-brand bg-brand" : "border-white/40 bg-night"
                      }`}
                  >
                    <span className={`h-2 w-2 rounded-full ${i === ipoStages.length - 1 ? "bg-white" : "bg-[#ff5d63]"}`} />
                  </span>
                  <p className="text-[0.65rem] uppercase tracking-[0.2em] text-white/40">Stage {String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-2 font-display text-xl leading-snug">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/55">{s.text}</p>
                </Reveal>
              ))}
            </ol>
            <p className="mt-10 text-xs text-white/40">Indicative stages — sequencing varies by company and market.</p>
          </div>
        </DarkSection>
      )}

      {/* Moments (Consultants) */}
      {c.moments && (
        <section className="py-20 md:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <p className="eyebrow">Where we engage</p>
              <h2 className="display mt-5 text-4xl sm:text-5xl">
                Moments that <em>call for clarity.</em>
              </h2>
            </Reveal>
            <div className="lg:col-span-6 lg:col-start-7">
              <ul className="divide-y divide-line border-y border-line">
                {c.moments.map((m, i) => (
                  <Reveal as="li" key={m} delay={i * 60} className="flex items-center gap-6 py-5">
                    <span className="font-display text-sm text-brand">{String(i + 1).padStart(2, "0")}</span>
                    <span className="font-display text-xl">{m}</span>
                  </Reveal>
                ))}
              </ul>
              <Reveal className="mt-8">
                <Link
                  href={`/companies/${companyById.capital.slug}`}
                  className="group inline-flex items-center gap-2 text-sm text-ink-2 hover:text-brand"
                >
                  Funding the plan? <span className="font-medium text-brand">Unified Capital Consulting</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Reveal>
            </div>
          </div>
        </section>
      )}

      {/* Full-width video showcase (Power) */}
      {c.id === "power" && (
        <section className="border-t border-line/60 py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal>
              <p className="eyebrow">AtmosPOLE™ in Action</p>
              <h2 className="display mt-4 text-3xl sm:text-5xl lg:whitespace-nowrap">
                Engineering Cleaner, <em>Smarter Urban Spaces.</em>
              </h2>
            </Reveal>
            <Reveal delay={80} className="mt-10 overflow-hidden rounded-3xl border border-line bg-black shadow-[0_24px_60px_-20px_rgba(12,21,39,0.35)] ring-1 ring-ink/10">
              <video
                src="/atmospole/demo.mp4"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                className="w-full max-h-[80vh] object-cover"
              />
            </Reveal>
          </div>
        </section>
      )}

      {/* Field Deployments Gallery (Power) */}
      {c.id === "power" && <PowerFieldGallery />}

      {/* AtmosPOLE showcase (Power) */}
      {c.id === "power" && <AtmosPoleSections />}

      {/* Focus areas (Power) */}
      {c.focusAreas && (
        <section className="border-t border-ink/[0.06] py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal>
              <p className="eyebrow">Key Focus Areas</p>
              <h2 className="display mt-5 text-4xl sm:text-5xl">Where Tributum Power <em>is focused.</em></h2>
            </Reveal>
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {c.focusAreas.map((f, i) => (
                <Reveal
                  key={f.title}
                  delay={i * 90}
                  className={`rounded-3xl p-7 md:p-9 ${i === 0 ? "bg-night text-white md:col-span-3 md:grid md:grid-cols-12 md:gap-10" : "border border-line bg-white"}`}
                >
                  <div className={i === 0 ? "md:col-span-5" : ""}>
                    <span className={`font-display text-sm ${i === 0 ? "text-[#ff5d63]" : "text-brand"}`}>0{i + 1}</span>
                    <h3 className={`mt-3 font-display ${i === 0 ? "text-3xl" : "text-2xl"}`}>{f.title}</h3>
                  </div>
                  <p className={`mt-4 leading-relaxed md:mt-3 ${i === 0 ? "text-white/70 md:col-span-7 md:text-lg" : "text-muted"}`}>{f.text}</p>
                </Reveal>
              ))}
            </div>
            {c.vision && (
              <Reveal className="mt-16 border-l-2 border-brand pl-6 md:pl-8">
                <p className="eyebrow">Our Vision</p>
                <p className="mt-5 max-w-4xl font-display text-2xl leading-snug md:text-3xl">{c.vision}</p>
              </Reveal>
            )}
          </div>
        </section>
      )}

      {/* Markets */}
      {/* Markets in focus — live right-to-left marquee */}
      <MarketsMarquee companyId={c.id} />

      {c.closing ? <CtaBand title={c.closing.title} text={c.closing.text} /> : <CtaBand />}

      {/* Prev / next */}
      <nav aria-label="Other companies" className="grid border-t border-line sm:grid-cols-2">
        <Link href={`/companies/${prev.slug}`} className="group flex items-center gap-4 border-b border-line px-5 py-8 transition-colors hover:bg-paper sm:border-b-0 sm:border-r sm:px-10">
          <ArrowLeft className="h-5 w-5 text-brand transition-transform group-hover:-translate-x-1" />
          <span>
            <span className="block text-xs uppercase tracking-[0.18em] text-muted">Previous</span>
            <span className="font-display text-lg">{prev.short}</span>
          </span>
        </Link>
        <Link href={`/companies/${next.slug}`} className="group flex items-center justify-end gap-4 px-5 py-8 text-right transition-colors hover:bg-paper sm:px-10">
          <span>
            <span className="block text-xs uppercase tracking-[0.18em] text-muted">Next</span>
            <span className="font-display text-lg">{next.short}</span>
          </span>
          <ArrowRight className="h-5 w-5 text-brand transition-transform group-hover:translate-x-1" />
        </Link>
      </nav>
    </>
  );
}
