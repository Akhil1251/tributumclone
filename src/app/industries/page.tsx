import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import GlobalPresence from "@/components/GlobalPresence";
import IndustryMatrix from "@/components/IndustryMatrix";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Industries & Opportunities",
  description:
    "Where Tributum's businesses intersect: corporate services, capital advisory, international trade, energy infrastructure and strategic partnerships.",
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries & Opportunities"
        crumbs={[{ label: "Industries" }]}
        title={<>Where our businesses <em>intersect.</em></>}
        intro="Five areas of commercial activity — and the companies that bring capability to each. As the Group's portfolio develops, this section will expand to include completed assignments, selected projects, sector-specific expertise and case studies."
      />
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <IndustryMatrix />
          </Reveal>
        </div>
      </section>
      <div className="border-t border-line">
        <GlobalPresence />
      </div>
      <CtaBand />
    </>
  );
}
