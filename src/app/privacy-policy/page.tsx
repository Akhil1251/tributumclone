import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Privacy Policy" };

/* TODO: have this reviewed by your legal advisor before launch. */
export default function Privacy() {
  return (
    <LegalPage
      title="Privacy Policy"
      sections={[
        { h: "Information we collect", p: "When you contact us through this website we collect the details you provide, such as your name, organisation, email address, contact number, area of interest and message." },
        { h: "How we use it", p: "We use this information only to respond to your enquiry and to communicate with you about potential engagements with Tributum Group or its group companies." },
        { h: "Sharing", p: "Your information may be shared with the relevant group company handling your enquiry. We do not sell your personal information to third parties." },
        { h: "Retention and security", p: "We keep enquiry information only for as long as needed for the purposes above and take reasonable measures to protect it." },
        { h: "Your rights", p: `You may request access to, correction of or deletion of your personal information by writing to ${site.email}.` },
      ]}
    />
  );
}
