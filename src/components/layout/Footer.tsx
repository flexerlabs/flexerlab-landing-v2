import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import {
  DATABASE,
  LEGAL_NAV_LINKS,
  PRIMARY_NAV_LINKS,
  
  SOCIAL_LINKS,
  type SocialPlatform,
} from "@/db/data";
import { InstagramIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from '@hugeicons/react'

const SOCIAL_ICONS: Record<SocialPlatform, ReactNode> = {
  // instagram: (
  //   <svg
  //     width="17"
  //     height="17"
  //     viewBox="0 0 24 24"
  //     fill="none"
  //     stroke="currentColor"
  //     strokeWidth="1.75"
  //     strokeLinecap="round"
  //     strokeLinejoin="round"
  //     aria-hidden="true"
  //   >
  //     <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
  //     <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
  //     <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  //   </svg>
  // ),
  instagram: (
    <HugeiconsIcon icon={InstagramIcon} />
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

  const footerData = DATABASE.site
  return (
    <footer className="footer-gradient-bg mt-auto border-t border-white/15 text-white">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        <div className="border-x border-white/12 px-5 py-12 sm:px-8 sm:py-16">
          <div className="grid gap-10 md:grid-cols-[minmax(0,1.4fr)_repeat(2,minmax(0,0.8fr))]">
            <div className="flex flex-col gap-4">
              <Link
                href="/"
                className="inline-flex w-fit items-center gap-2.5 rounded-lg text-white"
              >
                <Image src="/logo/logo.png" alt="FlexerLab" width={20} height={20} />

                <span className="text-[16px] font-semibold tracking-[-0.02em] text-white">
                  {footerData.name}
                </span>
              </Link>
              <p className="max-w-[38ch] text-[15px] leading-[1.6] text-slate-300 lg:text-[15.5px]">
                {footerData.description}
              </p>

              <ul
                aria-label="Social media links"
                className="mt-1 flex flex-wrap items-center gap-2.5"
              >
                {SOCIAL_LINKS.map((social) => (
                  <li key={social.id}>
                    <Link
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${footerData.name} on ${social.label}`}
                      title={social.label}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.07] text-slate-200 transition-colors hover:border-[#93c5fd]/60 hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93c5fd]/50"
                    >
                      {SOCIAL_ICONS[social.id]}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <nav aria-label="Footer navigation" className="flex flex-col gap-3">
              <h2 className="text-[13.5px] font-semibold text-white lg:text-[14.5px]">
                Company
              </h2>
              <ul className="flex flex-col gap-2">
                {PRIMARY_NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex min-h-8 items-center text-[14.5px] text-slate-300 transition-colors hover:text-[#93c5fd] lg:text-[15px]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Legal navigation" className="flex flex-col gap-3">
              <h2 className="text-[13.5px] font-semibold text-white lg:text-[14.5px]">
                Legal
              </h2>
              <ul className="flex flex-col gap-2">
                {LEGAL_NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex min-h-8 items-center text-[14.5px] text-slate-300 transition-colors hover:text-[#93c5fd] lg:text-[15px]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-6 text-[13.5px] text-slate-400 lg:text-[14.5px]">
            <p>
              &copy; {footerData.copyrightYear} {footerData.name}. All rights
              reserved.
            </p>
            <a
              href={`mailto:${footerData.email}`}
              className="font-medium text-slate-200 transition-colors hover:text-[#93c5fd]"
            >
              {footerData.email}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
