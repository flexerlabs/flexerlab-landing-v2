import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Privacy Policy | FlexerLabs",
  description:
    "How FlexerLabs collects, processes, and protects information submitted through our website and engineering engagements.",
};

export default function PrivacyPolicyLayout({
  children,
}: {
  children: ReactNode;
}) {
  return children;
}
