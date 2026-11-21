import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import CompanyIcon from "./CompanyIcon";
import { companies } from "@/data/site";

/* The four companies arranged like the four quadrants of the logo mark:
   each tile's inner corner is rounded toward the centre. */
const corner = [
  "rounded-br-[3.5rem] sm:rounded-br-[5rem]",
  "rounded-bl-[3.5rem] sm:rounded-bl-[5rem]",
  "rounded-tr-[3.5rem] sm:rounded-tr-[5rem]",
  "rounded-tl-[3.5rem] sm:rounded-tl-[5rem]",
];

export default function GroupQuadrant() {
  return (
    <div className="relative mx-auto w-full max-w-[520px]">
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
        {companies.map((c, i) => {
          const light = i === 1; // top-right = dotted quadrant, like the logo
          return (
            <Link
              key={c.id}
              href={`/companies/${c.slug}`}
              className={`group relative flex aspect-square flex-col justify-between overflow-hidden p-4 transition-transform duration-500 hover:-translate-y-1 sm:p-6 ${corner[i]} ${
                light
                  ? "dot-grid border border-line bg-white text-ink"
                  : "bg-brand text-white hover:bg-brand-dark"
              }`}
            >
              <div className="flex items-start justify-between">
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-full sm:h-11 sm:w-11 ${
                    light ? "bg-brand text-white" : "bg-white/15 text-white"
                  }`}
                >
                  <CompanyIcon id={c.id} className="h-4 w-4 sm:h-5 sm:w-5" />
                </span>
                <ArrowUpRight
                  className={`h-4 w-4 opacity-60 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100 sm:h-5 sm:w-5 ${
                    light ? "text-brand" : ""
                  }`}
                />
              </div>
              <div>
                <p
                  className={`text-[0.58rem] uppercase tracking-[0.18em] sm:text-[0.65rem] ${
                    light ? "text-brand" : "text-white/70"
                  }`}
                >
                  0{i + 1} · {c.vertical}
                </p>
                <p className="mt-1.5 font-display text-base leading-tight sm:text-xl">{c.short}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
