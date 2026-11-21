import Link from "next/link";
import { companies, companyById, industries } from "@/data/site";

function Mark({ type }: { type: "lead" | "support" | null }) {
  if (type === "lead")
    return <span className="inline-block h-3.5 w-3.5 rounded-full bg-brand" aria-label="Leads" />;
  if (type === "support")
    return <span className="inline-block h-3.5 w-3.5 rounded-full border-[1.5px] border-brand" aria-label="Supports" />;
  return <span className="inline-block h-px w-3 bg-line" aria-hidden />;
}

export default function IndustryMatrix() {
  return (
    <div>
      {/* Desktop table */}
      <div className="hidden overflow-hidden rounded-3xl border border-line md:block">
        <table className="w-full text-left">
          <thead className="bg-paper">
            <tr>
              <th className="px-6 py-5 text-[0.68rem] font-medium uppercase tracking-[0.18em] text-muted">Industry</th>
              {companies.map((c) => (
                <th key={c.id} className="w-[13%] px-3 py-5 text-center">
                  <Link href={`/companies/${c.slug}`} className="text-xs font-medium text-ink-2 hover:text-brand">
                    {c.short}
                  </Link>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {industries.map((ind) => (
              <tr key={ind.title} className="border-t border-line transition-colors hover:bg-paper/60">
                <td className="px-6 py-6">
                  <p className="font-display text-lg leading-snug">{ind.title}</p>
                  <p className="mt-1 max-w-md text-sm text-muted">{ind.text}</p>
                </td>
                {companies.map((c) => (
                  <td key={c.id} className="px-3 py-6 text-center">
                    <Mark type={ind.lead === c.id ? "lead" : ind.support.includes(c.id) ? "support" : null} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <ul className="space-y-4 md:hidden">
        {industries.map((ind) => (
          <li key={ind.title} className="rounded-2xl border border-line p-5">
            <p className="font-display text-lg leading-snug">{ind.title}</p>
            <p className="mt-1 text-sm text-muted">{ind.text}</p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand px-3 py-1 text-white">
                Leads · {companyById[ind.lead].short}
              </span>
              {ind.support.map((id) => (
                <span key={id} className="rounded-full border border-brand/40 px-3 py-1 text-ink-2">
                  {companyById[id].short}
                </span>
              ))}
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-5 flex flex-wrap gap-5 text-xs text-muted">
        <span className="flex items-center gap-2"><Mark type="lead" /> Primary focus</span>
        <span className="flex items-center gap-2"><Mark type="support" /> Complementary capability</span>
      </div>
    </div>
  );
}
