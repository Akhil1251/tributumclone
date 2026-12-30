import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import ProjectsShowcase from "@/components/ProjectsShowcase";

export const metadata: Metadata = {
  title: "Track Records — Landmark Projects & Strategic Engagements",
  description:
    "Landmark projects and strategic engagements across international township development, renewable energy, global trade, structured finance, and urban climate infrastructure.",
};

export default function ProjectsPage() {
  return (
    <>
      {/* Dedicated Projects Hero */}
      <section className="relative overflow-hidden bg-white text-ink">
        <Image
          src="/projects/hero.jpg"
          alt="Global infrastructure, renewable energy, and financial skyline"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/95 via-50% to-transparent" />
        <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-32 sm:px-8 md:pb-28 md:pt-40">
          <p className="eyebrow">Landmark Projects &amp; Strategic Engagements</p>
          <h1 className="display mt-5 max-w-3xl text-4xl text-ink sm:text-6xl">
            Delivering impact <em className="text-brand">across borders.</em>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-2 sm:text-lg">
            Selected engagements across international township development, renewable energy, global
            trade, structured finance, and urban climate infrastructure.
          </p>
        </div>

        {/* Full-width stats bar at the bottom of the hero */}
        <div className="relative border-t border-white/10 bg-ink/90 text-white backdrop-blur-md">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-5 py-6 sm:grid-cols-4 sm:px-8">
            <div>
              <p className="font-display text-2xl font-bold text-white">
                €325<span className="text-brand">M+</span>
              </p>
              <p className="mt-1 text-xs text-white/75">International Infrastructure Projects Facilitated</p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-white">
                425 <span className="text-brand">MW+</span>
              </p>
              <p className="mt-1 text-xs text-white/75">Solar Energy Projects Portfolio</p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-white">
                $200<span className="text-brand">M+</span>
              </p>
              <p className="mt-1 text-xs text-white/75">Domestic &amp; Cross-Border Debt Syndication</p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-white">
                $400<span className="text-brand">M+</span>
              </p>
              <p className="mt-1 text-xs text-white/75">Proposed Urban Climate Infrastructure Investment</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <ProjectsShowcase />

          <Reveal className="mt-16 flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-line bg-white/80 p-8">
            <div>
              <p className="eyebrow">Work With Us</p>
              <h3 className="mt-2 font-display text-2xl text-ink">
                Exploring a strategic project or partnership?
              </h3>
            </div>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-lg bg-brand px-6 py-3.5 text-sm font-medium text-white shadow-[0_12px_28px_-12px_rgba(209,26,34,0.9)] transition-colors hover:bg-brand-dark"
            >
              Get in Touch
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
