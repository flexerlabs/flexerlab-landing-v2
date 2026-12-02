import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Contact Us | FlexerLabs",
  description:
    "Start a project or schedule a technical scoping call with FlexerLabs.",
};

export default function ContactLayout({ children }: { children: ReactNode }) {
  return children;
}
