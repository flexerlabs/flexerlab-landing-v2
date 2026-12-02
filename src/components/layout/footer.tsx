import Link from "next/link";
import {
  LEGAL_NAV_LINKS,
  PRIMARY_NAV_LINKS,
  SITE_CONFIG,
} from "@/constants/site-config";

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
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                  className="shrink-0"
                >
                  <path
                    d="M12 2.5 20.5 7.25v9.5L12 21.5l-8.5-4.75v-9.5L12 2.5Z"
                    fill="#1e47c2"
                    fillOpacity="0.1"
                    stroke="#1e47c2"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M12 7.5 16.5 10v4.5L12 17l-4.5-2.5V10L12 7.5Z"
                    fill="#1e47c2"
                  />
                </svg>
                <span className="text-[16px] font-semibold tracking-[-0.02em] text-slate-950">
                  {SITE_CONFIG.name}
                </span>
              </Link>
              <p className="max-w-[38ch] text-[14.5px] leading-[1.6] text-slate-600">
                {SITE_CONFIG.description}
              </p>
              <p className="text-[13px] text-slate-500">
                {SITE_CONFIG.location}
              </p>
            </div>

            <nav aria-label="Footer navigation" className="flex flex-col gap-3">
              <h2 className="text-[13px] font-semibold text-slate-950">
                Company
              </h2>
              <ul className="flex flex-col gap-2">
                {PRIMARY_NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex min-h-8 items-center text-[14px] text-slate-600 transition-colors hover:text-[#1e47c2]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Legal navigation" className="flex flex-col gap-3">
              <h2 className="text-[13px] font-semibold text-slate-950">
                Legal
              </h2>
              <ul className="flex flex-col gap-2">
                {LEGAL_NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex min-h-8 items-center text-[14px] text-slate-600 transition-colors hover:text-[#1e47c2]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200/80 pt-6 text-[13px] text-slate-500">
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
