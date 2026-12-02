import {
  LegalDocument,
  type LegalSection,
} from "@/components/layout/legal-document";

const REFUND_SECTIONS: LegalSection[] = [
  {
    id: "milestone-billing",
    heading: "1. Milestone-based engagements",
    paragraphs: [
      "Engineering engagements are structured around clearly defined milestones or fixed-scope sprints outlined in your Statement of Work (SOW).",
      "Initial project deposits reserve dedicated engineering capacity and are non-refundable once kickoff and architectural discovery have commenced, unless otherwise specified in your agreement.",
    ],
  },
  {
    id: "cancellation",
    heading: "2. Cancellation and pausing",
    paragraphs: [
      "Either party may pause or terminate an ongoing retainer or multi-milestone engagement with 14 days' written notice.",
      "Upon termination, FlexerLabs will invoice only for completed milestones and verified engineering hours delivered up to the effective termination date, and will hand over all completed work product.",
    ],
  },
  {
    id: "refund-eligibility",
    heading: "3. Refund eligibility",
    paragraphs: [
      "If a pre-paid milestone or retainer period is canceled prior to the start of work for that cycle, any unearned balance is eligible for a full refund within 10 business days.",
      "Disputes regarding delivered work are addressed first through a remediation sprint at no additional cost to bring deliverables into alignment with the agreed acceptance criteria.",
    ],
  },
];

export default function RefundPolicyPage() {
  return (
    <LegalDocument
      title="Refund Policy"
      description="Clear guidelines on milestone deposits, retainer cancellations, and unearned balance refunds."
      effectiveDate="December 2, 2026"
      currentPath="/refund-policy"
      sections={REFUND_SECTIONS}
    />
  );
}
