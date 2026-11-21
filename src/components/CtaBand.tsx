import ArrowLink from "./ArrowLink";
import Reveal from "./Reveal";

/* Page-specific call to action. Without a custom title nothing renders —
   the footer already carries the general "Let's build what's next" band. */
export default function CtaBand({ title, text }: { title?: string; text?: string }) {
  if (!title) return null;
  return (
    <section className="py-16 md:py-24">
      <Reveal className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-3xl rounded-tr-[5rem] border border-line bg-white/70 p-8 backdrop-blur md:p-14">
          <div className="dot-grid pointer-events-none absolute right-0 top-0 h-full w-1/2 [mask-image:linear-gradient(to_left,black,transparent)]" />
          <div className="relative grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <h2 className="display text-3xl sm:text-4xl">{title}</h2>
              <p className="mt-4 max-w-2xl leading-relaxed text-muted">{text}</p>
            </div>
            <div className="md:col-span-4 md:text-right">
              <ArrowLink href="/contact">Start a Conversation</ArrowLink>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
