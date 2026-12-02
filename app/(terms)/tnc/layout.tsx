import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Terms & Conditions | FlexerLabs",
  description:
    "Terms and conditions governing use of the FlexerLabs website and software engineering engagements.",
};

export default function TncLayout({ children }: { children: ReactNode }) {
  return children;
}
