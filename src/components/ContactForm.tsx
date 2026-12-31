"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const interests = ["Consulting", "Capital Advisory", "International Trade", "Power & Energy", "Other"];

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const thankYouRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === "sent") {
      thankYouRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [status]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setError("");
    const form = e.currentTarget;
    const body = Object.fromEntries(new FormData(form).entries());
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Something went wrong.");
      setStatus("sent");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (status === "sent") {
    return (
      <div ref={thankYouRef} className="flex flex-col items-start rounded-3xl border border-line bg-paper p-8 md:p-12">
        <CheckCircle2 className="h-10 w-10 text-brand" strokeWidth={1.4} />
        <h3 className="display mt-6 text-3xl">Thank you.</h3>
        <p className="mt-3 max-w-md text-muted">
          Your message has been received. The relevant team at Tributum Group will be in touch shortly.
        </p>
        <button onClick={() => setStatus("idle")} className="mt-8 text-sm text-brand underline underline-offset-4">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-3xl border border-line bg-white p-6 shadow-[0_30px_60px_-40px_rgba(0,0,0,0.25)] sm:p-8 md:p-10">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full Name" name="name" required autoComplete="name" />
        <Field label="Company / Organisation" name="company" autoComplete="organization" />
        <Field label="Email Address" name="email" type="email" required autoComplete="email" />
        <Field label="Contact Number" name="phone" type="tel" autoComplete="tel" />
      </div>

      <fieldset className="mt-6">
        <legend className="text-xs font-medium uppercase tracking-[0.14em] text-muted">Area of Interest</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {interests.map((i, idx) => (
            <label key={i} className="cursor-pointer">
              <input type="radio" name="interest" value={i} defaultChecked={idx === 0} className="peer sr-only" />
              <span className="inline-block rounded-full border border-line px-4 py-2 text-sm text-ink-2 transition-colors peer-checked:border-brand peer-checked:bg-brand peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-brand/40">
                {i}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="mt-6 block">
        <span className="text-xs font-medium uppercase tracking-[0.14em] text-muted">Message *</span>
        <textarea
          name="message"
          required
          rows={5}
          className="mt-2 w-full resize-y rounded-xl border border-line bg-paper/50 px-4 py-3 text-[0.95rem] outline-none transition focus:border-brand focus:bg-white focus:ring-4 focus:ring-brand/10"
          placeholder="Tell us briefly what you are exploring…"
        />
      </label>

      {status === "error" && <p className="mt-4 text-sm text-brand">{error}</p>}

      <div className="mt-8 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted">We respond to every enquiry. Your details stay private.</p>
        <button
          type="submit"
          disabled={status === "sending"}
          className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-brand px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-brand-dark disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : "Send Message"}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </form>
  );
}

function Field({
  label,
  required,
  ...props
}: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="text-xs font-medium uppercase tracking-[0.14em] text-muted">
        {label} {required && "*"}
      </span>
      <input
        required={required}
        {...props}
        className="mt-2 w-full rounded-xl border border-line bg-paper/50 px-4 py-3 text-[0.95rem] outline-none transition focus:border-brand focus:bg-white focus:ring-4 focus:ring-brand/10"
      />
    </label>
  );
}
