import Reveal from '@/components/Reveal';

const DETAILS = [
  { label: 'Technology Partner', value: 'Accel1 Inc., USA' },
  { label: 'Research & Impact Assessment Partner', value: 'IIT Roorkee' },
  { label: 'Intellectual Property', value: 'Patent Application Published | Trademarked' },
];

export default function PowerInnovationSection() {
  return (
    <section className="border-t border-ink/[0.06] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <p className="eyebrow">Innovation &amp; Intellectual Property</p>
          <h2 className="display mt-5 max-w-3xl text-4xl sm:text-5xl">
            AtmosPOLE™ — <em>Engineering the Future of Urban Living</em>
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <Reveal className="space-y-5 text-base leading-relaxed text-ink-2 lg:col-span-7">
            <p>
              AtmosPOLE™, an intelligent urban climate infrastructure platform, has achieved a
              significant intellectual property milestone with the formal publication of its patent
              application.
            </p>
            <p>
              Combining environmental engineering, intelligent infrastructure and sustainable urban
              solutions, AtmosPOLE™ reflects Tributum&apos;s commitment to technology-led innovation
              and responsible enterprise.
            </p>
          </Reveal>

          <Reveal delay={80} className="divide-y divide-line border-y border-line lg:col-span-5">
            {DETAILS.map((item) => (
              <div key={item.label} className="py-4">
                <p className="text-xs font-medium uppercase tracking-wider text-brand">
                  {item.label}
                </p>
                <p className="mt-1 font-display text-lg text-ink">{item.value}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
