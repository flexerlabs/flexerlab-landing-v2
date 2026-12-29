import type { Metadata } from "next";
import { Geist, Geist_Mono, Figtree } from "next/font/google";
import "./globals.css";
import { InitialLoader } from "@/components/layout/initial-loader";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { cn } from "@/lib/utils";
import { siteMetaData } from "@/db/site-data";
import { GoogleTagManager } from '@next/third-parties/google'
import { siteConfig } from "@/config/site.config";

const figtree = Figtree({ subsets: ['latin'], variable: '--font-sans' });

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = siteMetaData

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", geistSans.variable, geistMono.variable, "font-sans", figtree.variable)}
    >
      <body className="noise-gradient-bg flex min-h-dvh flex-col font-sans text-slate-900">
        <InitialLoader />
        {children}
        <WhatsAppButton />
        {siteConfig.google.gtm && <GoogleTagManager gtmId={siteConfig.google.gtm} />}
      </body>
    </html>
  );
}
