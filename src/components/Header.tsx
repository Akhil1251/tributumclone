"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, X, ArrowRight, ArrowUpRight } from "lucide-react";
import Logo from "./Logo";
import CompanyIcon from "./CompanyIcon";
import { companies, nav } from "@/data/site";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [companiesOpen, setCompaniesOpen] = useState(false);
  const [teamOpen, setTeamOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [subOpen, setSubOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setCompaniesOpen(false);
    setTeamOpen(false);
    setSubOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      {/* Floating pill header */}
      <header className="fixed inset-x-2 top-2 z-50 sm:inset-x-4 sm:top-3 lg:inset-x-6">
        <div
          className={`mx-auto flex h-[60px] max-w-[1400px] items-center justify-between rounded-full border pl-4 pr-2 backdrop-blur-xl transition-all duration-300 sm:h-[64px] sm:pl-6 ${
            scrolled || open
              ? "border-white/70 bg-white/80 shadow-[0_12px_40px_-18px_rgba(12,30,58,0.35)]"
              : "border-white/50 bg-white/55 shadow-[0_8px_30px_-20px_rgba(12,30,58,0.25)]"
          }`}
        >
          <Logo compact />

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {nav.map((item) =>
              item.href === "/companies" ? (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setCompaniesOpen(true)}
                  onMouseLeave={() => setCompaniesOpen(false)}
                >
                  <Link
                    href={item.href}
                    onClick={() => setCompaniesOpen(false)}
                    className={`relative flex items-center gap-1 px-2.5 py-2 text-[0.86rem] transition-colors hover:text-brand xl:px-4 ${
                      isActive(item.href) ? "text-brand" : "text-ink-2"
                    }`}
                  >
                    {item.label}
                    {isActive(item.href) && <span className="absolute inset-x-2.5 -bottom-0.5 h-[2px] rounded-full bg-brand" />}
                    <ChevronDown className={`h-3.5 w-3.5 transition-transform ${companiesOpen ? "rotate-180" : ""}`} />
                  </Link>
                  <div
                    className={`absolute left-1/2 top-full w-[560px] -translate-x-1/2 pt-3 transition-all duration-200 ${
                      companiesOpen ? "visible opacity-100" : "pointer-events-none invisible opacity-0"
                    }`}
                  >
                    <div className="grid grid-cols-2 gap-1 rounded-2xl border border-line bg-white p-3 shadow-xl">
                      {companies.map((c) => (
                        <Link
                          key={c.id}
                          href={`/companies/${c.slug}`}
                          onClick={() => setCompaniesOpen(false)}
                          className="flex gap-3 rounded-xl p-3 transition-colors hover:bg-paper"
                        >
                          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand">
                            <CompanyIcon id={c.id} className="h-[18px] w-[18px]" />
                          </span>
                          <span>
                            <span className="block text-sm font-medium text-ink">{c.short}</span>
                            <span className="mt-0.5 block text-xs text-muted">{c.vertical}</span>
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : item.href === "/team" ? (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setTeamOpen(true)}
                  onMouseLeave={() => setTeamOpen(false)}
                >
                  <button
                    type="button"
                    onClick={() => setTeamOpen((v) => !v)}
                    className={`relative flex cursor-pointer items-center gap-1 px-2.5 py-2 text-[0.86rem] transition-colors hover:text-brand xl:px-4 ${
                      isActive(item.href) ? "text-brand" : "text-ink-2"
                    }`}
                  >
                    {item.label}
                    {isActive(item.href) && <span className="absolute inset-x-2.5 -bottom-0.5 h-[2px] rounded-full bg-brand" />}
                    <ChevronDown className={`h-3.5 w-3.5 transition-transform ${teamOpen ? "rotate-180" : ""}`} />
                  </button>
                  <div
                    className={`absolute left-1/2 top-full w-[560px] -translate-x-1/2 pt-3 transition-all duration-200 ${
                      teamOpen ? "visible opacity-100" : "pointer-events-none invisible opacity-0"
                    }`}
                  >
                    <div className="grid grid-cols-2 gap-1 rounded-2xl border border-line bg-white p-3 shadow-xl">
                      {[
                        { id: "consultants" as const, short: "Tributum Consultants", vertical: "Consulting" },
                        { id: "impex" as const, short: "Tributum Impex", vertical: "International Trade" },
                        { id: "power" as const, short: "Tributum Power", vertical: "Power & Energy" },
                        { id: "capital" as const, short: "Unified Capital", vertical: "Capital Advisory" },
                      ].map((c) => (
                        <Link
                          key={c.id}
                          href={`/team/${c.id}`}
                          onClick={() => setTeamOpen(false)}
                          className="flex gap-3 rounded-xl p-3 transition-colors hover:bg-paper"
                        >
                          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand">
                            <CompanyIcon id={c.id} className="h-[18px] w-[18px]" />
                          </span>
                          <span>
                            <span className="block text-sm font-medium text-ink">{c.short}</span>
                            <span className="mt-0.5 block text-xs text-muted">{c.vertical}</span>
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative px-2.5 py-2 text-[0.86rem] transition-colors hover:text-brand xl:px-4 ${
                    isActive(item.href) ? "text-brand" : "text-ink-2"
                  }`}
                >
                  {item.label}
                  {isActive(item.href) && <span className="absolute inset-x-2.5 -bottom-0.5 h-[2px] rounded-full bg-brand xl:inset-x-4" />}
                </Link>
              ),
            )}
            <span className="mx-3 h-7 w-px bg-ink/15" aria-hidden />
            <Link
              href="/contact"
              className="group inline-flex items-center gap-1.5 rounded-full bg-brand px-5 py-3 text-sm font-medium text-white shadow-[0_8px_20px_-8px_rgba(209,26,34,0.7)] transition-colors hover:bg-brand-dark"
            >
              Enquire
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-white lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

      </header>
        {/* Mobile menu */}
        <div
          id="mobile-menu"
          className={`fixed inset-x-2 bottom-2 top-[72px] z-40 overflow-y-auto rounded-3xl border border-white/70 bg-white/95 shadow-2xl backdrop-blur-xl transition-all duration-300 sm:inset-x-4 sm:top-[80px] lg:hidden ${
            open ? "visible opacity-100" : "invisible opacity-0"
          }`}
        >
          <nav aria-label="Mobile" className="px-5 pb-8 pt-2">
            {nav.map((item) =>
              item.href === "/companies" ? (
                <div key={item.href} className="border-b border-line">
                  <button
                    type="button"
                    onClick={() => setSubOpen((v) => !v)}
                    aria-expanded={subOpen}
                    className="flex w-full items-center justify-between py-4 text-left font-display text-2xl"
                  >
                    {item.label}
                    <ChevronDown className={`h-5 w-5 text-brand transition-transform ${subOpen ? "rotate-180" : ""}`} />
                  </button>
                  <div className={`grid transition-all duration-300 ${subOpen ? "grid-rows-[1fr] pb-4" : "grid-rows-[0fr]"}`}>
                    <div className="overflow-hidden">
                      <Link href="/companies" className="block py-2 pl-1 text-sm text-brand">
                        Overview of all companies →
                      </Link>
                      {companies.map((c) => (
                        <Link key={c.id} href={`/companies/${c.slug}`} className="flex items-center gap-3 py-2.5 pl-1">
                          <CompanyIcon id={c.id} className="h-4 w-4 text-brand" />
                          <span className="text-[0.95rem]">{c.short}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : item.href === "/team" ? (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setTeamOpen(true)}
                  onMouseLeave={() => setTeamOpen(false)}
                >
                  <button
                    type="button"
                    onClick={() => setTeamOpen((v) => !v)}
                    className={`relative flex cursor-pointer items-center gap-1 px-2.5 py-2 text-[0.86rem] transition-colors hover:text-brand xl:px-4 ${
                      isActive(item.href) ? "text-brand" : "text-ink-2"
                    }`}
                  >
                    {item.label}
                    {isActive(item.href) && <span className="absolute inset-x-2.5 -bottom-0.5 h-[2px] rounded-full bg-brand" />}
                    <ChevronDown className={`h-3.5 w-3.5 transition-transform ${teamOpen ? "rotate-180" : ""}`} />
                  </button>
                  <div
                    className={`absolute left-1/2 top-full w-[560px] -translate-x-1/2 pt-3 transition-all duration-200 ${
                      teamOpen ? "visible opacity-100" : "pointer-events-none invisible opacity-0"
                    }`}
                  >
                    <div className="grid grid-cols-2 gap-1 rounded-2xl border border-line bg-white p-3 shadow-xl">
                      {[
                        { id: "consultants" as const, short: "Tributum Consultants", vertical: "Consulting" },
                        { id: "impex" as const, short: "Tributum Impex", vertical: "International Trade" },
                        { id: "power" as const, short: "Tributum Power", vertical: "Power & Energy" },
                        { id: "capital" as const, short: "Unified Capital", vertical: "Capital Advisory" },
                      ].map((c) => (
                        <Link
                          key={c.id}
                          href={`/team/${c.id}`}
                          onClick={() => setTeamOpen(false)}
                          className="flex gap-3 rounded-xl p-3 transition-colors hover:bg-paper"
                        >
                          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand">
                            <CompanyIcon id={c.id} className="h-[18px] w-[18px]" />
                          </span>
                          <span>
                            <span className="block text-sm font-medium text-ink">{c.short}</span>
                            <span className="mt-0.5 block text-xs text-muted">{c.vertical}</span>
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center justify-between border-b border-line py-4 font-display text-2xl ${
                    isActive(item.href) ? "text-brand" : ""
                  }`}
                >
                  {item.label}
                  <ArrowRight className="h-4 w-4 text-muted" strokeWidth={1.5} />
                </Link>
              ),
            )}
            <Link
              href="/contact"
              className="mt-8 flex items-center justify-center gap-2 rounded-full bg-brand py-4 font-medium text-white"
            >
              Start a Conversation <ArrowRight className="h-4 w-4" />
            </Link>
          </nav>
        </div>
    </>
  );
}
