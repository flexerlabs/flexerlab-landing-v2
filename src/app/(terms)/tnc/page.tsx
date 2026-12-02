import {
  LegalDocument,
  type LegalSection,
} from "@/components/layout/legal-document";

const TNC_SECTIONS: LegalSection[] = [
  {
    id: "scope-of-terms",
    heading: "1. Acceptance and scope",
    paragraphs: [
      "By accessing the FlexerLabs website, you agree to these Terms & Conditions. Client software engineering engagements are additionally governed by the executed Master Services Agreement (MSA) and Statement of Work (SOW), which take precedence in the event of any conflict.",
    ],
  },
  {
    id: "intellectual-property",
    heading: "2. Intellectual property",
    paragraphs: [
      "Upon full payment of applicable milestone invoices, all custom source code, documentation, and design artifacts created specifically for a client under an SOW assign to the client.",
      "FlexerLabs retains ownership of pre-existing internal utilities, open-source libraries, and general engineering methodologies.",
    ],
  },
  {
    id: "acceptable-use",
    heading: "3. Website use",
    paragraphs: [
      "All brand marks, case study copy, and architectural diagrams published on this site belong to FlexerLabs or their respective clients and may not be republished as your own work.",
      "You agree not to probe, disrupt, or attempt unauthorized access to any form endpoints or infrastructure supporting this website.",
    ],
  },
  {
    id: "limitation-of-liability",
    heading: "4. Limitation of liability",
    paragraphs: [
      "This website and its informational content are provided on an 'as-is' basis without warranties of any kind. To the maximum extent permitted by law, FlexerLabs is not liable for indirect or consequential damages arising from use of this website.",
    ],
  },
];

export default function TncPage() {
  return (
    <LegalDocument
      title="Terms & Conditions"
      description="Terms governing the use of FlexerLabs digital properties and client engineering engagements."
      effectiveDate="December 2, 2026"
      currentPath="/tnc"
      sections={TNC_SECTIONS}
    />
  );
}
