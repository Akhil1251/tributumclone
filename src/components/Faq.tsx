import { Plus } from "lucide-react";
import { faqs } from "@/data/site";

export default function Faq() {
  return (
    <div className="divide-y divide-line border-y border-line">
      {faqs.map((f, i) => (
        <details key={f.q} className="group py-1" open={i === 0}>
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
            <span className="font-display text-lg leading-snug text-ink transition-colors group-open:text-brand md:text-xl">
              {f.q}
            </span>
            <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line transition-all group-open:rotate-45 group-open:border-brand group-open:bg-brand group-open:text-white">
              <Plus className="h-3.5 w-3.5" />
            </span>
          </summary>
          <p className="max-w-2xl pb-6 pr-10 text-[0.95rem] leading-relaxed text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
