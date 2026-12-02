import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Services | FlexerLabs",
  description:
    "Web platforms, accessible design systems, developer tooling, and performance audits engineered by FlexerLabs.",
};

export default function ServicesLayout({ children }: { children: ReactNode }) {
  return children;
}
