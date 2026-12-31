import Link from "next/link";
import Image from "next/image";
import { InstagramIcon, Linkedin02Icon, NewTwitterIcon, RedditIcon, YoutubeIcon,Facebook02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from '@hugeicons/react'

export function Footer() {
  return (
    <footer className="footer-gradient-bg mt-auto border-t border-white/15 text-white">
      <div className="mx-auto max-w-290 px-4 sm:px-6">
        <div className="border-x border-white/12 px-5 py-12 sm:px-8 sm:py-16">
          <div className="grid gap-10 md:grid-cols-[minmax(0,1.4fr)_repeat(2,minmax(0,0.8fr))]">
            <div className="flex flex-col gap-4">
              <Link
                href="/"
                className="inline-flex w-fit items-center gap-2.5 rounded-lg text-white"
              >
                <Image src="/logo/logo.png" alt="FlexerLab" width={20} height={20} />
                <span className="text-[16px] font-semibold tracking-[-0.02em] text-white">
                  FlexerLabs
                </span>
              </Link>
              <p className="max-w-[38ch] text-[15px] leading-[1.6] text-slate-300 lg:text-[15.5px]">
                FlexerLabs designs and engineers dependable web platforms, design systems, and developer tools built to ship cleanly.
              </p>

              <ul
                aria-label="Social media links"
                className="mt-1 flex flex-wrap items-center gap-2.5"
              >
                <li>
                  <Link
                    href={"https://www.instagram.com/flexerlabs"}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`FlexerLabs on Instagram`}
                    title={"Instagram"}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.07] text-slate-200 transition-colors hover:border-[#93c5fd]/60 hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93c5fd]/50"
                  >
                    <HugeiconsIcon icon={InstagramIcon} />
                  </Link>
                </li>
                <li>
                  <Link
                    href={"https://x.com/FlexerrLabs"}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`FlexerLabs on X`}
                    title={"X.com"}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.07] text-slate-200 transition-colors hover:border-[#93c5fd]/60 hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93c5fd]/50"
                  >
                    <HugeiconsIcon icon={NewTwitterIcon} />
                  </Link>
                </li>
                <li>
                  <Link
                    href={"https://www.linkedin.com/company/flexerlabs"}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`FlexerLabs on LinkedIn`}
                    title={"LinkedIn"}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.07] text-slate-200 transition-colors hover:border-[#93c5fd]/60 hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93c5fd]/50"
                  >
                    <HugeiconsIcon icon={Linkedin02Icon} />
                  </Link>
                </li>
                <li>
                  <Link
                    href={"https://www.reddit.com/user/Flexerlabs"}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`FlexerLabs on Reddit`}
                    title={"Reddit"}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.07] text-slate-200 transition-colors hover:border-[#93c5fd]/60 hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93c5fd]/50"
                  >
                    <HugeiconsIcon icon={RedditIcon} />
                  </Link>
                </li>
                <li>
                  <Link
                    href={"https://www.youtube.com/@flexerlabs"}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`FlexerLabs on Youtube`}
                    title={"Youtube"}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.07] text-slate-200 transition-colors hover:border-[#93c5fd]/60 hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93c5fd]/50"
                  >
                    <HugeiconsIcon icon={YoutubeIcon} />
                  </Link>
                </li>
                <li>
                  <Link
                    href={"https://www.facebook.com/profile.php?id=61572093370166"}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`FlexerLabs on Facebook`}
                    title={"Facebook"}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.07] text-slate-200 transition-colors hover:border-[#93c5fd]/60 hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93c5fd]/50"
                  >
                    <HugeiconsIcon icon={Facebook02Icon} />
                  </Link>
                </li>

              </ul>
            </div>

            <nav aria-label="Footer navigation" className="flex flex-col gap-3">
              <h2 className="text-[13.5px] font-semibold text-white lg:text-[14.5px]">
                Company
              </h2>
              <ul className="flex flex-col gap-2">
                <li>
                  <Link
                    href={"/"}
                    className="inline-flex min-h-8 items-center text-[14.5px] text-slate-300 transition-colors hover:text-[#93c5fd] lg:text-[15px]"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    href={"/services"}
                    className="inline-flex min-h-8 items-center text-[14.5px] text-slate-300 transition-colors hover:text-[#93c5fd] lg:text-[15px]"
                  >
                    Services
                  </Link>
                </li>
                <li>
                  <Link
                    href={"/projects"}
                    className="inline-flex min-h-8 items-center text-[14.5px] text-slate-300 transition-colors hover:text-[#93c5fd] lg:text-[15px]"
                  >
                    Projects
                  </Link>
                </li>
                <li>
                  <Link
                    href={"/contact-us"}
                    className="inline-flex min-h-8 items-center text-[14.5px] text-slate-300 transition-colors hover:text-[#93c5fd] lg:text-[15px]"
                  >
                    Contact Us
                  </Link>
                </li>
              </ul>
            </nav>

            <nav aria-label="Legal navigation" className="flex flex-col gap-3">
              <h2 className="text-[13.5px] font-semibold text-white lg:text-[14.5px]">
                Legal
              </h2>
              <ul className="flex flex-col gap-2">
                <li key={"/privacy-policy"}>
                  <Link
                    href={"/privacy-policy"}
                    className="inline-flex min-h-8 items-center text-[14.5px] text-slate-300 transition-colors hover:text-[#93c5fd] lg:text-[15px]"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li key={"/refund-policy"}>
                  <Link
                    href={"/refund-policy"}
                    className="inline-flex min-h-8 items-center text-[14.5px] text-slate-300 transition-colors hover:text-[#93c5fd] lg:text-[15px]"
                  >
                    Refund Policy
                  </Link>
                </li>
                <li key={"/tnc"}>
                  <Link
                    href={"/tnc"}
                    className="inline-flex min-h-8 items-center text-[14.5px] text-slate-300 transition-colors hover:text-[#93c5fd] lg:text-[15px]"
                  >
                    Terms & Conditions
                  </Link>
                </li>
              </ul>
            </nav>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-6 text-[13.5px] text-slate-400 lg:text-[14.5px]">
            <p>
              &copy; 2026 FlexerLabs. All rights reserved.
            </p>
            <a
              href={`mailto:hello@flexerlabs.com`}
              className="font-medium text-slate-200 transition-colors hover:text-[#93c5fd]"
            >
              hello@flexerlabs.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
