import PageHero from "./PageHero";

export default function LegalPage({
  title,
  sections,
}: {
  title: string;
  sections: { h: string; p: string }[];
}) {
  return (
    <>
      <PageHero eyebrow="Legal" crumbs={[{ label: title }]} title={title} />
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-3xl space-y-10 px-5 sm:px-8">
          <p className="text-sm text-muted">Last updated: {new Date().toLocaleDateString("en-GB", { month: "long", year: "numeric" })}</p>
          {sections.map((s) => (
            <div key={s.h}>
              <h2 className="font-display text-2xl">{s.h}</h2>
              <p className="mt-3 leading-relaxed text-muted">{s.p}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
