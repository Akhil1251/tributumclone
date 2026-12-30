import { Suspense } from "react";
import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import PageHero from "@/components/PageHero";
import TeamShowcase from "@/components/TeamShowcase";

export const metadata: Metadata = {
  title: "Our Team",
  description: "The leadership behind Tributum Group and its companies.",
};

export default function TeamPage() {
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
          <Suspense fallback={null}>
            <TeamShowcase />
          </Suspense>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
