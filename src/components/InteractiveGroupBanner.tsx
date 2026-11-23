import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import DarkSection from "@/components/DarkSection";

function Label({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`flex items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.24em] ${light ? "text-white/80" : "text-ink"}`}>
      <span className="h-[2px] w-7 bg-brand" />
      {children}
    </p>
  );
}

export default function InteractiveGroupBanner() {
  return (
    <section className="relative py-6 md:py-10">
      <div className="mx-auto max-w-7xl px-3 sm:px-4">
        <DarkSection className="rounded-[22px] sm:rounded-[28px]">
          <div className="grid items-center gap-8 px-6 py-10 sm:px-10 md:py-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Label light>Tributum Group · Synergy & Scale</Label>
              <h2 className="display mt-6 text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.12]">
                Four Specialized Companies.{" "}
                <em className="!text-[#ff5d63] not-italic italic">One Connected Enterprise.</em>
              </h2>
            </div>
            <div className="lg:col-span-6 lg:border-l lg:border-white/15 lg:pl-10">
              <p className="text-[0.98rem] leading-relaxed text-white/75">
                Bringing together strategic management consulting, capital advisory, global commodity trade, and
                sustainable urban climate infrastructure into a unified, high-performing ecosystem.
              </p>
              <Link
                href="/companies"
                className="group mt-6 inline-flex items-center gap-2 rounded-xl bg-brand px-6 py-3.5 text-sm font-medium text-white shadow-[0_12px_28px_-10px_rgba(209,26,34,0.8)] transition-all hover:bg-white hover:text-ink hover:shadow-white/20"
              >
                Discover Tributum Group
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </DarkSection>
      </div>
    </section>
  );
}
