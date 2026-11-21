import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import CompanyIcon from "@/components/CompanyIcon";
import CtaBand from "@/components/CtaBand";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { companies } from "@/data/site";

export const metadata: Metadata = {
  title: "Our Companies",
  description: "Tributum Consultants, Unified Capital Consulting, Tributum Impex and Tributum Power.",
};

export default function CompaniesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Companies"
        crumbs={[{ label: "Our Companies" }]}
        title={<>Four specialised companies. <em>One</em> connected group.</>}
        intro="Each company focuses on a distinct business opportunity, while sharing the Group's commitment to professionalism, commercial discipline and long-term value creation."
      />
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl space-y-6 px-5 sm:px-8">
          {companies.map((c, i) => (
            <Reveal key={c.id}>
              <Link
                href={`/companies/${c.slug}`}
                className="group grid overflow-hidden rounded-3xl border border-line bg-white transition-shadow hover:shadow-[0_30px_60px_-35px_rgba(0,0,0,0.3)] md:grid-cols-12"
              >
                <div className={`relative flex flex-col justify-between gap-10 p-7 md:col-span-4 md:p-10 ${i % 2 ? "bg-night text-white" : "bg-brand text-white"}`}>
                  <div className="dot-grid-dark pointer-events-none absolute inset-0" />
                  <div className="relative flex items-center justify-between">
                    <span className="font-display text-5xl text-white/25">0{i + 1}</span>
                    <CompanyIcon id={c.id} className="h-9 w-9" />
                  </div>
                  <div className="relative">
                    <p className="text-[0.65rem] uppercase tracking-[0.2em] text-white/70">{c.vertical}</p>
                    <h2 className="mt-2 font-display text-2xl leading-tight md:text-[1.7rem]">{c.name}</h2>
                  </div>
                </div>
                <div className="flex flex-col p-7 md:col-span-8 md:p-10">
                  <Image src={c.logo} alt={`${c.short} logo`} width={560} height={170} className="mb-6 h-10 w-auto self-start md:h-12" />
                  <p className="display text-2xl md:text-3xl">{c.headline}</p>
                  <p className="mt-4 leading-relaxed text-muted">{c.summary}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {c.services.slice(0, 4).map((s) => (
                      <li key={s} className="rounded-full bg-paper px-3.5 py-1.5 text-xs text-ink-2">{s}</li>
                    ))}
                  </ul>
                  <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-brand">
                    Explore {c.short} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
