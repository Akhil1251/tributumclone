import type { ReactNode } from "react";
import Link from "next/link";

export default function PageHero({
  eyebrow,
  title,
  intro,
  crumbs = [],
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  crumbs?: { label: string; href?: string }[];
}) {
  return (
    <section className="relative overflow-hidden border-b border-ink/[0.06]">
      <div className="dot-grid pointer-events-none absolute inset-y-0 right-0 hidden w-1/3 opacity-60 [mask-image:linear-gradient(to_left,black,transparent)] md:block" />
      <div className="relative mx-auto hidden max-w-7xl items-center justify-between border-b border-ink/[0.07] px-5 py-4 text-[0.68rem] uppercase tracking-[0.16em] text-muted sm:px-8 md:flex">
        <span>Consulting · Capital Advisory · International Trade · Power &amp; Energy</span>
        <span>A Diversified Business Group — India</span>
      </div>
      <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-14 sm:px-8 md:pb-24 md:pt-20">
        <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-xs text-muted">
          <Link href="/" className="hover:text-brand">Home</Link>
          {crumbs.map((c) => (
            <span key={c.label} className="flex items-center gap-2">
              <span aria-hidden>/</span>
              {c.href ? <Link href={c.href} className="hover:text-brand">{c.label}</Link> : <span className="text-ink">{c.label}</span>}
            </span>
          ))}
        </nav>
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="display mt-5 max-w-4xl text-4xl sm:text-5xl md:text-6xl">{title}</h1>
        {intro && <div className="mt-6 max-w-2xl whitespace-pre-line text-base leading-relaxed text-muted md:text-lg">{intro}</div>}
      </div>
    </section>
  );
}
