import type { Metadata } from "next";
import { Mail, MapPin, Clock, Phone } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import CompanyIcon from "@/components/CompanyIcon";
import { companies, site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with Tributum Group to discuss how we can work together.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        crumbs={[{ label: "Contact Us" }]}
        title={<>Let&apos;s start a <em>conversation.</em></>}
        intro="Whether you are exploring a business partnership, evaluating a funding requirement, seeking trade opportunities or considering an energy-sector project, we welcome the opportunity to connect."
      />
      <section className="py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="text-lg leading-relaxed text-ink-2">
              Get in touch with Tributum Group to discuss how we can work together.
            </p>
            <ul className="mt-10 space-y-6">
              <li className="flex gap-4">
                <Mail className="mt-1 h-5 w-5 text-brand" strokeWidth={1.5} />
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-muted">Email</p>
                  <a href={`mailto:${site.email}`} className="mt-1 block hover:text-brand">{site.email}</a>
                </div>
              </li>
              <li className="flex gap-4">
                <Phone className="mt-1 h-5 w-5 text-brand" strokeWidth={1.5} />
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-muted">Telephone</p>
                  <a href={`tel:${site.phoneHref}`} className="mt-1 block hover:text-brand">{site.phone}</a>
                </div>
              </li>
              <li className="flex gap-4">
                <MapPin className="mt-1 h-5 w-5 text-brand" strokeWidth={1.5} />
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-muted">Headquarters</p>
                  <p className="mt-1">{site.location}</p>
                </div>
              </li>
              <li className="flex gap-4">
                <Clock className="mt-1 h-5 w-5 text-brand" strokeWidth={1.5} />
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-muted">Response</p>
                  <p className="mt-1">Within two business days</p>
                </div>
              </li>
            </ul>
            <div className="mt-12 border-t border-line pt-8">
              <p className="text-xs uppercase tracking-[0.18em] text-muted">Our Companies</p>
              <ul className="mt-4 space-y-3">
                {companies.map((c) => (
                  <li key={c.id} className="flex items-center gap-3 text-sm text-ink-2">
                    <CompanyIcon id={c.id} className="h-4 w-4 text-brand" />
                    <span>{c.name} <span className="text-muted">— {c.vertical}</span></span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-8">
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
