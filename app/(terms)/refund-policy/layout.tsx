import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Refund Policy | FlexerLabs",
  description:
    "Milestone billing, cancellation terms, and refund eligibility for FlexerLabs engineering engagements.",
};

export default function RefundPolicyLayout({
  children,
}: {
  children: ReactNode;
}) {
  return children;
}
