import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Projects | FlexerLabs",
  description:
    "Case studies and production systems engineered by FlexerLabs across web platforms, design systems, and developer tooling.",
};

export default function ProjectsLayout({ children }: { children: ReactNode }) {
  return children;
}
