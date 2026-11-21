import type { Metadata } from "next";
import Image from "next/image";
import CtaBand from "@/components/CtaBand";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { team } from "@/data/site";

export const metadata: Metadata = {
  title: "Our Team",
  description: "The leadership behind Tributum Group and its companies.",
};

function initials(name: string) {
  return name.split(" ").map((p) => p[0]).slice(0, 2).join("");
}

export default function TeamPage() {
  const [lead, ...rest] = team;
  return (
    <>
      <PageHero
        eyebrow="Our Team"
        crumbs={[{ label: "Team" }]}
        title={<>The people behind <em>the Group.</em></>}
        intro="Experienced leadership across strategy, finance, trade and infrastructure—working together to build lasting value for our partners."
      />

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          {/* Lead profile */}
          <Reveal className="grid overflow-hidden rounded-3xl border border-line md:grid-cols-12">
            <div className="relative flex aspect-[4/3] items-center justify-center bg-brand md:col-span-5 md:aspect-auto md:min-h-[380px]">
              <div className="dot-grid-dark pointer-events-none absolute inset-0" />
              {lead.photo ? (
                <Image src={lead.photo} alt={lead.name} fill className="object-cover" />
              ) : (
                <span className="relative font-display text-7xl text-white/90">{initials(lead.name)}</span>
              )}
            </div>
            <div className="flex flex-col justify-center p-7 md:col-span-7 md:p-12">
              <p className="eyebrow">{lead.company}</p>
              <h2 className="display mt-5 text-3xl md:text-4xl">{lead.name}</h2>
              <p className="mt-2 font-accent text-lg italic text-brand">{lead.role}</p>
              <p className="mt-6 max-w-lg leading-relaxed text-muted">{lead.bio}</p>
            </div>
          </Reveal>

          {/* Others */}
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {rest.map((m, i) => (
              <Reveal key={i} delay={i * 80} className="group overflow-hidden rounded-3xl border border-line bg-white">
                <div className="relative flex aspect-[4/3.4] items-center justify-center bg-paper">
                  <div className="dot-grid pointer-events-none absolute inset-0 opacity-70" />
                  {m.photo ? (
                    <Image src={m.photo} alt={m.name} fill className="object-cover" />
                  ) : (
                    <span className="relative flex h-24 w-24 items-center justify-center rounded-full rounded-br-none bg-white font-display text-3xl text-brand shadow-sm">
                      {initials(m.name)}
                    </span>
                  )}
                </div>
                <div className="border-t border-line p-6">
                  <p className="text-[0.65rem] uppercase tracking-[0.18em] text-brand">{m.company}</p>
                  <h3 className="mt-2 font-display text-xl">{m.name}</h3>
                  <p className="text-sm text-ink-2">{m.role}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{m.bio}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CtaBand title="Interested in working with us?" text="We are always open to conversations with professionals, partners and institutions who share our commitment to long-term value creation." />
    </>
  );
}
