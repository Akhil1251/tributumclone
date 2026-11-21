import type { Metadata } from "next";
import Connections from "@/components/Connections";
import PartnersMarquee from "@/components/PartnersMarquee";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import GroupQuadrant from "@/components/GroupQuadrant";
import { about, approach, mission, values, vision } from "@/data/site";
import { ShieldCheck, Target, Lightbulb, Sprout } from "lucide-react";
import DarkSection from "@/components/DarkSection";

export const metadata: Metadata = {
  title: "About Us",
  description: "Tributum Group is a diversified business platform across consulting, capital advisory, international trade and the power sector.",
};

const valueIcons = [ShieldCheck, Target, Lightbulb, Sprout];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        crumbs={[{ label: "About Us" }]}
        title={<>A group built around <em>opportunity.</em></>}
        intro={about.paragraphs[0]}
      />

      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12">
          <Reveal className="space-y-6 text-base leading-relaxed text-muted md:text-lg lg:col-span-6">
            <p className="eyebrow">Our Story</p>
            {about.paragraphs.slice(1).map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>
          <Reveal delay={150} className="lg:col-span-5 lg:col-start-8">
            <GroupQuadrant />
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <DarkSection className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <p className="eyebrow !text-[#ff5d63]">Our Core Values</p>
            <h2 className="display mt-5 max-w-2xl text-4xl sm:text-5xl">
              The principles we <em className="!text-[#ff5d63]">build</em> on.
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-px overflow-hidden rounded-3xl bg-night-line sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => {
              const Icon = valueIcons[i];
              return (
                <Reveal key={v.title} delay={i * 90} className="bg-night p-7 md:p-9">
                  <Icon className="h-7 w-7 text-[#ff5d63]" strokeWidth={1.3} />
                  <h3 className="mt-8 font-display text-xl">{v.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/60">{v.text}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </DarkSection>

      {/* Vision / Mission */}
      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 md:grid-cols-2 md:gap-16">
          {[{ t: "Our Vision", b: vision }, { t: "Our Mission", b: mission }].map((x, i) => (
            <Reveal key={x.t} delay={i * 120} className="border-l-2 border-brand pl-6 md:pl-8">
              <p className="eyebrow">{x.t}</p>
              <p className="mt-5 font-display text-2xl leading-snug md:text-3xl">{x.b}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Approach */}
      <section className="border-t border-ink/[0.06] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <p className="eyebrow">Our Approach</p>
            <h2 className="display mt-5 text-4xl sm:text-5xl">How we <em>work.</em></h2>
          </Reveal>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {approach.map((a, i) => (
              <Reveal key={a.title} delay={i * 90} className="border-t border-ink pt-6">
                <p className="font-display text-sm text-brand">0{i + 1}</p>
                <h3 className="mt-3 font-display text-xl">{a.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{a.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="border-t border-ink/[0.06]">
        <Connections />
      </div>
      <PartnersMarquee title={<>Partners we <em>work alongside.</em></>} />
    </>
  );
}
