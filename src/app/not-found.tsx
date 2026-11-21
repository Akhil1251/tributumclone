import ArrowLink from "@/components/ArrowLink";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <p className="eyebrow">404</p>
        <h1 className="display mt-5 text-5xl">This page could <em>not be found.</em></h1>
        <ArrowLink href="/" className="mt-10">Back to home</ArrowLink>
      </div>
    </section>
  );
}
