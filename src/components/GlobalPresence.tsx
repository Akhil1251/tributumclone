import { getMapData } from "@/lib/geo";
import WorldMapClient from "./WorldMapClient";
import Reveal from "./Reveal";

export default function GlobalPresence() {
  const data = getMapData();
  return (
    <section id="presence" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="eyebrow">Global Presence</p>
            <h2 className="display mt-5 text-4xl sm:text-5xl">
              Rooted in India. <em>Connected</em> across markets.
            </h2>
          </div>
          <p className="text-base leading-relaxed text-muted md:col-span-5">
            From our base in India, the Group&apos;s companies connect businesses, capital and
            counterparties across the Middle East, Africa, Europe and Asia. Select a company to see
            where each one is focused.
          </p>
        </Reveal>
        <div className="mt-10 md:mt-14">
          <WorldMapClient data={data} />
        </div>
      </div>
    </section>
  );
}
