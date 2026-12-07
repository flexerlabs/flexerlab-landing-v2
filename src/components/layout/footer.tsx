import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import {
  FOOTER_SOCIAL_LINKS,
  LEGAL_NAV_LINKS,
  PRIMARY_NAV_LINKS,
  SITE_CONFIG,
  type SocialPlatform,
} from "@/db/data";

const SOCIAL_ICONS: Record<SocialPlatform, ReactNode> = {
  instagram: (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  ),
  twitter: (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
    </svg>
  ),
  linkedin: (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  ),
  reddit: (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="13.5" r="7" />
      <path d="M12 6.5 13.5 3l3.5.75" />
      <circle cx="18" cy="4" r="1.25" />
      <circle cx="5" cy="11.5" r="1.5" />
      <circle cx="19" cy="11.5" r="1.5" />
      <circle cx="9.5" cy="13" r="0.9" fill="currentColor" stroke="none" />
      <circle cx="14.5" cy="13" r="0.9" fill="currentColor" stroke="none" />
      <path d="M9.5 16.25c1.4 1 3.6 1 5 0" />
    </svg>
  ),
  youtube: (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="14" x="2" y="5" rx="4" />
      <path d="m10 9 5 3-5 3z" fill="currentColor" stroke="none" />
    </svg>
  ),
};

export function Footer() {
  return (
    <footer className="border-t border-slate-200/80 bg-white text-slate-900">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        <div className="border-x border-slate-200/80 px-5 py-12 sm:px-8 sm:py-16">
          <div className="grid gap-10 md:grid-cols-[minmax(0,1.4fr)_repeat(2,minmax(0,0.8fr))]">
            <div className="flex flex-col gap-4">
              <Link
                href="/"
                className="inline-flex w-fit items-center gap-2.5 rounded-lg text-slate-950"
              >
                <Image src="/logo/logo.png" alt="FlexerLab" width={20} height={0} className="invert" />
                <span className="text-[16px] font-semibold tracking-[-0.02em] text-slate-950">
                  {SITE_CONFIG.name}
                </span>
              </Link>
              <p className="max-w-[38ch] text-[15px] leading-[1.6] text-slate-600 lg:text-[15.5px]">
                {SITE_CONFIG.description}
              </p>
              <p className="text-[13.5px] text-slate-500 lg:text-[14.5px]">
                {SITE_CONFIG.location}
              </p>
              <ul
                aria-label="Social media links"
                className="mt-1 flex flex-wrap items-center gap-2.5"
              >
                {FOOTER_SOCIAL_LINKS.map((social) => (
                  <li key={social.id}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${SITE_CONFIG.name} on ${social.label}`}
                      title={social.label}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#1e47c2]/20 bg-[#1e47c2]/[0.04] text-[#1e47c2] transition-colors hover:border-[#1e47c2] hover:bg-[#1e47c2] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1e47c2]/40"
                    >
                      {SOCIAL_ICONS[social.id]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <nav aria-label="Footer navigation" className="flex flex-col gap-3">
              <h2 className="text-[13.5px] font-semibold text-slate-950 lg:text-[14.5px]">
                Company
              </h2>
              <ul className="flex flex-col gap-2">
                {PRIMARY_NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex min-h-8 items-center text-[14.5px] text-slate-600 transition-colors hover:text-[#1e47c2] lg:text-[15px]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Legal navigation" className="flex flex-col gap-3">
              <h2 className="text-[13.5px] font-semibold text-slate-950 lg:text-[14.5px]">
                Legal
              </h2>
              <ul className="flex flex-col gap-2">
                {LEGAL_NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex min-h-8 items-center text-[14.5px] text-slate-600 transition-colors hover:text-[#1e47c2] lg:text-[15px]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200/80 pt-6 text-[13.5px] text-slate-500 lg:text-[14.5px]">
            <p>
              &copy; {SITE_CONFIG.copyrightYear} {SITE_CONFIG.name}. All rights
              reserved.
            </p>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="font-medium text-slate-700 transition-colors hover:text-[#1e47c2]"
            >
              {SITE_CONFIG.email}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
