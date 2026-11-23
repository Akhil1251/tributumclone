import Image from "next/image";
import AtmosPoleExplorer from "./AtmosPole";
import Reveal from "./Reveal";
import { developerBenefits, poleCapabilities, poleModels } from "@/data/atmospole";
import DarkSection from "./DarkSection";

/* Full AtmosPOLE™ showcase used on the Tributum Power page. */
export default function AtmosPoleSections() {
  return (
    <>
      {/* Intro */}
      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="eyebrow">Flagship · AtmosPOLE™</p>
            <h2 className="display mt-5 text-4xl sm:text-5xl">
              A climate-restoration system, <em>disguised as a streetlight.</em>
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg">
              An India-designed modular urban climate platform integrating environmental sensing, air
              treatment, smart lighting, connectivity and digital intelligence — clean energy, smart
              sensing, active mist scrubbing and live public displays in a single street-side unit.
            </p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {poleCapabilities.map((c) => (
                <li key={c} className="rounded-full border border-line bg-paper px-4 py-2 text-sm text-ink-2">{c}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl rounded-tl-[5rem]">
              <Image
                src="/atmospole/promenade.jpg"
                alt="AtmosPOLE units along a landscaped promenade"
                width={1400}
                height={605}
                className="h-auto w-full"
                sizes="(min-width: 1024px) 600px, 100vw"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Anatomy */}
      <DarkSection className="py-20 md:py-28">
        
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="mb-12 max-w-2xl">
            <p className="eyebrow !text-[#ff5d63]">Inside the unit</p>
            <h2 className="display mt-5 text-4xl sm:text-5xl">
              One pole. <em className="!text-[#ff5d63]">Many solutions.</em>
            </h2>
            <p className="mt-5 text-white/60">Select a point to explore.</p>
          </Reveal>
          <AtmosPoleExplorer />
        </div>
      </DarkSection>

      {/* Range */}
      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow">The range</p>
            <h2 className="display mt-5 text-4xl sm:text-5xl">
              Know your air. <em>Live smarter.</em>
            </h2>
            <div className="mt-10 divide-y divide-line border-y border-line">
              {poleModels.map((m) => (
                <div key={m.name} className="flex items-start justify-between gap-6 py-6">
                  <div>
                    <h3 className="font-display text-2xl">{m.name}</h3>
                    <p className="mt-1 text-sm text-muted">{m.screens}</p>
                  </div>
                  <p className="shrink-0 font-display text-3xl text-brand">{m.height}</p>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-6 lg:col-start-7">
            <div className="overflow-hidden rounded-3xl rounded-br-[5rem] bg-white">
              <Image
                src="/atmospole/pole-range.jpg"
                alt="AtmosPOLE Smart and Ultra models"
                width={1240}
                height={1057}
                className="h-auto w-full"
                sizes="(min-width: 1024px) 580px, 100vw"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* For developments */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">For developments</p>
            <h2 className="display mt-5 text-4xl sm:text-5xl">
              Why developers <em>choose AtmosPOLE™.</em>
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {developerBenefits.map((b, i) => (
              <Reveal key={b.title} delay={i * 80} className="bg-white p-7 md:p-8">
                <span className="font-display text-sm text-brand">0{i + 1}</span>
                <h3 className="mt-4 font-display text-xl">{b.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{b.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
