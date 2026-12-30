import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import CtaBand from "@/components/CtaBand";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";

type Person = {
  name: string;
  role: string;
  subRole?: string;
  label: string;
  photo?: string;
  bio?: string;
};

type CompanyTeamConfig = {
  id: string;
  company: string;
  cards: Person[];
};

function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

const COMPANY_TEAMS: Record<string, CompanyTeamConfig> = {
  consultants: {
    id: "consultants",
    company: "Tributum Consultants",
    cards: [
      {
        name: "Ravi Rao",
        role: "Founder & Managing Director",
        label: "Founder",
        photo: "/team/Ravi Rao.png",
        bio: "Provides strategic direction to the Group and leads relationships with partners, investors and institutions.",
      },
      {
        name: "Prashant Kumar",
        role: "Director",
        label: "Director",
        photo: "/team/Prashant Kumar.png",
        bio: "Leads corporate advisory, debt and equity syndication, and transaction structuring across domestic and cross-border mandates.",
      },
      {
        name: "Kamleshwar Tyagi",
        role: "Director",
        label: "Director",
        photo: "/team/Kamleshwar Tyagi.png",
        bio: "Oversees strategic business consulting, M&A execution, and institutional client relationships.",
      },
    ],
  },
  impex: {
    id: "impex",
    company: "Tributum Impex",
    cards: [
      {
        name: "Ravi Rao",
        role: "Partner",
        label: "Partner",
        photo: "/team/Ravi Rao.png",
      },
      {
        name: "Vivek Kesarwani",
        role: "Partner",
        label: "Partner",
        photo: "/team/Vivek Kesarwani.png",
      },
    ],
  },
  power: {
    id: "power",
    company: "Tributum Power",
    cards: [
      {
        name: "Ravi Rao",
        role: "CEO",
        label: "Leadership",
        photo: "/team/Ravi Rao.png",
      },
      {
        name: "Vivek Kesarwani",
        role: "Chairman",
        label: "Leadership",
        photo: "/team/Vivek Kesarwani.png",
      },
      {
        name: "Sanjay Kommera",
        role: "Director at Tributum Power",
        subRole: "CEO at Accel1 USA",
        label: "Leadership",
        photo: "/team/Sanjay Kommera.jpg",
      },
      {
        name: "Prashant Kumar",
        role: "Chief Financial Officer",
        label: "Executive",
        photo: "/team/Prashant Kumar.png",
      },
      {
        name: "Sanjay Gupta",
        role: "Chief Operating Officer",
        label: "Executive",
        photo: "/team/Sanjay Gupta.jpg",
      },
      {
        name: "Vishal Mittal",
        role: "Chief Procurement Officer",
        label: "Executive",
        photo: "/team/Vishal Mittal.png",
      },
    ],
  },
  capital: {
    id: "capital",
    company: "Unified Capital",
    cards: [
      {
        name: "Ravi Rao",
        role: "Partner",
        label: "Partner",
        photo: "/team/Ravi Rao.png",
      },
      {
        name: "Prashant Kumar",
        role: "Partner",
        label: "Partner",
        photo: "/team/Prashant Kumar.png",
      },
      {
        name: "Kamleshwar Tyagi",
        role: "Partner",
        label: "Partner",
        photo: "/team/Kamleshwar Tyagi.png",
      },
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(COMPANY_TEAMS).map((company) => ({ company }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ company: string }>;
}): Promise<Metadata> {
  const { company } = await params;
  const cfg = COMPANY_TEAMS[company];
  return {
    title: cfg ? `${cfg.company} — Team` : "Team",
    description: cfg ? `Leadership and team at ${cfg.company}.` : undefined,
  };
}

export default async function CompanyTeamPage({
  params,
}: {
  params: Promise<{ company: string }>;
}) {
  const { company } = await params;
  const cfg = COMPANY_TEAMS[company];
  if (!cfg) notFound();

  return (
    <>
      <PageHero
        eyebrow="Our Team"
        crumbs={[{ label: "Team", href: "/team" }, { label: cfg.company }]}
        title={
          <>
            {cfg.company} <em>Team.</em>
          </>
        }
        intro={`Leadership and specialists driving ${cfg.company}.`}
      />

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div
            className={`grid gap-6 sm:grid-cols-2 ${cfg.cards.length === 2 ? "lg:grid-cols-2" : "lg:grid-cols-3"
              }`}
          >
            {cfg.cards.map((person, i) => (
              <Reveal
                key={`${person.name}-${i}`}
                delay={i * 80}
                className="flex flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-[0_8px_28px_-14px_rgba(12,21,39,0.1)]"
              >
                <div className="relative flex aspect-[3/4] items-center justify-center bg-white">
                  {person.photo ? (
                    <Image
                      src={person.photo}
                      alt={person.name}
                      fill
                      className="object-cover object-top"
                    />
                  ) : (
                    <span className="flex h-24 w-24 items-center justify-center rounded-full bg-white font-display text-3xl text-brand shadow-sm">
                      {initials(person.name)}
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand">
                    {person.label}
                  </p>
                  <h2 className="mt-2 font-display text-2xl text-ink">{person.name}</h2>
                  <p className="mt-0.5 font-accent text-base italic text-brand">{person.role}</p>
                  {person.subRole && (
                    <p className="font-accent text-base italic text-brand">{person.subRole}</p>
                  )}
                  {person.bio && (
                    <p className="mt-4 text-sm leading-relaxed text-ink-2">{person.bio}</p>
                  )}
                </div>
              </Reveal>
            ))}
          </div>

          {cfg.id === "consultants" && (
            <div className="mt-12 border-t border-line pt-12">
              <Reveal>
                <p className="eyebrow">Mentor</p>
              </Reveal>
              <div className="mt-6 max-w-sm">
                <Reveal className="flex flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-[0_8px_28px_-14px_rgba(12,21,39,0.1)]">
                  <div className="relative aspect-[3/4] bg-white">
                    <Image
                      src="/team/ps-mentor.jpg"
                      alt="P S Tiwana"
                      fill
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand">
                      Mentor
                    </p>
                    <h2 className="mt-2 font-display text-2xl text-ink">P S Tiwana</h2>
                    <p className="mt-0.5 font-accent text-base italic text-brand">Mentor</p>
                  </div>
                </Reveal>
              </div>
            </div>
          )}

          {cfg.id === "consultants" && (
            <div className="mt-20 border-t border-line pt-16">
              <Reveal>
                <p className="eyebrow">Advisory Board</p>
                <h2 className="display mt-4 text-3xl sm:text-4xl">
                  Strategic <em>Advisors.</em>
                </h2>
              </Reveal>
              <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  {
                    name: "Chief Justice (Retd.) Iqbal Ahmed Ansari",
                    photo: "/team/Chief Justice (Retd.) Iqbal Ahmed Ansari .png",
                  },
                  {
                    name: "Dr. Dnyaneshwar M Mulay",
                    photo: "/team/Dr. Dnyaneshwar M Mulay.png",
                  },
                  {
                    name: "S K Goyal IAS",
                    photo: "/team/S K Goyal IAS.png",
                  },
                  {
                    name: "Dr. Harvannsh Chawla",
                    photo: "/team/Harvannsh Chawla.png",
                  },
                  {
                    name: "Yoro Mohamed Diallo",
                    photo: "/team/Yoro Mohamed Diallo.png",
                  },
                  {
                    name: "Ameth El Moustapha DIOP",
                    photo: "/team/Ameth EI Moustapha DIOP.png",
                  },
                ].map((advisor, i) => (
                  <Reveal
                    key={advisor.name}
                    delay={i * 70}
                    className="flex flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-[0_8px_28px_-14px_rgba(12,21,39,0.1)]"
                  >
                    <div className="relative aspect-[3/4] bg-white">
                      <Image
                        src={advisor.photo}
                        alt={advisor.name}
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover object-top"
                      />
                    </div>
                    <div className="p-6">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand">
                        Advisory Board
                      </p>
                      <h3 className="mt-2 font-display text-xl text-ink">{advisor.name}</h3>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
