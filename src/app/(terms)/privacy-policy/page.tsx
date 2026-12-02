import {
  LegalDocument,
  type LegalSection,
} from "@/components/layout/legal-document";

const PRIVACY_SECTIONS: LegalSection[] = [
  {
    id: "information-collected",
    heading: "1. Information we collect",
    paragraphs: [
      "When you submit an inquiry through our contact form or correspond with us by email, we collect the contact details and project context you voluntarily provide, such as your name, work email address, company name, and project requirements.",
      "We do not sell personal data or run third-party advertising trackers on this website.",
    ],
  },
  {
    id: "how-we-use",
    heading: "2. How we use information",
    paragraphs: [
      "We use submitted information strictly to evaluate project fit, respond to your inquiry, prepare technical proposals, and deliver contracted engineering services.",
      "Operational server logs (such as IP address, browser user agent, and request timestamps) may be retained temporarily for security, abuse prevention, and reliability diagnostics.",
    ],
  },
  {
    id: "data-retention",
    heading: "3. Data retention and security",
    paragraphs: [
      "We retain inquiry records only as long as necessary to fulfill the purpose for which they were collected or to meet applicable legal and accounting obligations.",
      "Access to client correspondence and repository credentials is restricted to engineers directly assigned to your engagement using encrypted transport and least-privilege access controls.",
    ],
  },
  {
    id: "your-rights",
    heading: "4. Your rights",
    paragraphs: [
      "You may request access to, correction of, or deletion of personal information you have shared with FlexerLabs at any time by emailing hello@flexerlabs.com.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalDocument
      title="Privacy Policy"
      description="How FlexerLabs handles contact information, project briefs, and operational telemetry."
      effectiveDate="December 2, 2026"
      currentPath="/privacy-policy"
      sections={PRIVACY_SECTIONS}
    />
  );
}
