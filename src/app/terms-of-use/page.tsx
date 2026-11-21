import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { disclaimer } from "@/data/site";

export const metadata: Metadata = { title: "Terms of Use" };

/* TODO: have this reviewed by your legal advisor before launch. */
export default function Terms() {
  return (
    <LegalPage
      title="Terms of Use"
      sections={[
        { h: "About this website", p: disclaimer },
        { h: "No advice or offer", p: "Nothing on this website constitutes an offer, solicitation, investment recommendation or financial, legal or tax advice. You should seek independent professional advice before making any decision." },
        { h: "Intellectual property", p: "The Tributum Group name, logo, AtmosPOLE™ and website content are the property of the Group or its companies and may not be used without prior written permission." },
        { h: "Limitation of liability", p: "While we aim to keep information accurate and current, we make no warranties as to its completeness or accuracy and accept no liability for any loss arising from its use." },
        { h: "Changes", p: "We may update these terms from time to time. Continued use of the website constitutes acceptance of the updated terms." },
      ]}
    />
  );
}
