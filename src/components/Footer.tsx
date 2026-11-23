import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import Clocks from "./Clocks";
import Logo from "./Logo";
import Aurora from "./Aurora";
import { companies, disclaimer, nav, site } from "@/data/site";
import { photos } from "@/data/photos";

export default function Footer() {
  return (
    <footer>
      {/* ── CTA band ── */}
      <div className="relative overflow-hidden bg-[#0b1d3a] bg-night text-white">
        <Aurora className="z-0" />
        <div className="absolute inset-y-0 right-0 z-[1] hidden w-[42%] md:block">
          <Image
            src={photos.cta}
            alt=""
            fill
            sizes="45vw"
            className="object-cover opacity-50 mix-blend-luminosity [mask-image:linear-gradient(to_right,transparent,black_60%)]"
          />
        </div>
        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-8 px-5 py-14 sm:px-8 md:py-16 lg:grid-cols-12">
          <h2 className="display text-4xl sm:text-5xl lg:col-span-4">
            Let&apos;s build
            <br />
            what&apos;s <em className="!text-[#ff5d63]">next.</em>
          </h2>
          <p className="max-w-xl text-[0.95rem] leading-relaxed text-white/75 lg:col-span-5 lg:border-l lg:border-white/20 lg:pl-8">
            Whether you are exploring a business partnership, evaluating a funding requirement, seeking
            trade opportunities or considering an energy-sector project, we welcome the opportunity to
            connect.
          </p>
          <div className="lg:col-span-3 lg:text-right">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-brand px-7 py-4 text-sm font-medium text-white shadow-[0_12px_30px_-10px_rgba(209,26,34,0.8)] transition-colors hover:bg-white hover:text-ink"
            >
              Start a Conversation
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* ── Light footer ── */}
      <div className="rounded-b-[22px] border-t border-white/60 bg-white/75 backdrop-blur-xl sm:rounded-b-[28px]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-10 py-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-3">
              <Logo showTagline />
              <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">{site.tagline}</p>
            </div>

            <nav aria-label="Footer" className="lg:col-span-3 lg:border-l lg:border-line lg:pl-8">
              <p className="text-[0.68rem] uppercase tracking-[0.18em] text-muted">The Group</p>
              <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
                {[...nav, { label: "Privacy Policy", href: "/privacy-policy" }, { label: "Terms of Use", href: "/terms-of-use" }].map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-ink-2 transition-colors hover:text-brand">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="lg:col-span-3 lg:border-l lg:border-line lg:pl-8">
              <p className="text-[0.68rem] uppercase tracking-[0.18em] text-muted">Our Companies</p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {companies.map((c) => (
                  <li key={c.id}>
                    <Link href={`/companies/${c.slug}`} className="text-ink-2 transition-colors hover:text-brand">
                      {c.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3 lg:border-l lg:border-line lg:pl-8">
              <p className="text-[0.68rem] uppercase tracking-[0.18em] text-muted">Contact</p>
              <ul className="mt-4 space-y-2.5 text-sm text-ink-2">
                <li>
                  <a href={`mailto:${site.email}`} className="flex items-center gap-2 hover:text-brand">
                    <Mail className="h-4 w-4 text-brand" strokeWidth={1.5} /> {site.email}
                  </a>
                </li>
                <li>
                  <a href={`tel:${site.phoneHref}`} className="flex items-center gap-2 hover:text-brand">
                    <Phone className="h-4 w-4 text-brand" strokeWidth={1.5} /> <span className="whitespace-nowrap">{site.phone}</span>
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-brand" strokeWidth={1.5} /> {site.location}
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col gap-4 border-t border-line py-6 md:flex-row md:items-center md:justify-between">
            <div className="rounded-full bg-night px-4 py-2">
              <Clocks />
            </div>
            <p className="text-xs text-muted">© {new Date().getFullYear()} Tributum Group. All rights reserved.</p>
          </div>
          <p className="pb-8 text-[0.7rem] leading-relaxed text-muted/80">{disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
