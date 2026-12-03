import type { Metadata } from "next";
import { Geist, Geist_Mono, Figtree } from "next/font/google";
import "./globals.css";
import { InitialLoader } from "@/components/layout/initial-loader";
import { cn } from "@/lib/utils";

const figtree = Figtree({ subsets: ['latin'], variable: '--font-sans' });

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FlexerLabs — Modular Software & Product Engineering",
  description:
    "FlexerLabs designs and engineers dependable web platforms, developer systems, and digital products built to ship cleanly.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", geistSans.variable, geistMono.variable, "font-sans", figtree.variable)}
    >
      <body className="flex min-h-full flex-col bg-white font-sans text-slate-900">
        {/* <InitialLoader /> */}
        {children}
        
      </body>
    </html>
  );
}
