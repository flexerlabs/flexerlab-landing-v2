import Link from "next/link";
import { SubpageShell } from "@/components/layout/subpage-shell";
import { LEGAL_NAV_LINKS, SITE_CONFIG } from "@/constants/site-config";

export interface LegalSection {
  id: string;
  heading: string;
  paragraphs: string[];
}

interface LegalDocumentProps {
  title: string;
  description: string;
  effectiveDate: string;
  currentPath: string;
  sections: LegalSection[];
}

export function LegalDocument({
  title,
  description,
  effectiveDate,
  currentPath,
  sections,
}: LegalDocumentProps) {
  return (
    <SubpageShell title={title} description={description}>
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        <div className="grid gap-12 border-x border-b border-slate-200/80 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-16">
          <aside className="flex flex-col gap-8 lg:sticky lg:top-24 lg:self-start">
            <nav aria-label="On this page">
              <h2 className="text-[13px] font-semibold text-slate-950">
                Contents
              </h2>
              <ul className="mt-3 flex flex-col gap-2 border-s border-slate-200 ps-3.5">
                {sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="inline-block py-0.5 text-[13.5px] text-slate-600 transition-colors hover:text-[#1e47c2]"
                    >
                      {section.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Other legal documents">
              <h2 className="text-[13px] font-semibold text-slate-950">
                Policies
              </h2>
              <ul className="mt-3 flex flex-col gap-2">
                {LEGAL_NAV_LINKS.map((link) => {
                  const isCurrent = link.href === currentPath;
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        aria-current={isCurrent ? "page" : undefined}
                        className={`text-[13.5px] transition-colors ${
                          isCurrent
                            ? "font-semibold text-[#1e47c2]"
                            : "text-slate-600 hover:text-[#1e47c2]"
                        }`}
                      >
                        {link.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </aside>

          <article className="max-w-[70ch]">
            <p className="font-mono text-[13px] text-slate-500">
              Effective date: {effectiveDate}
            </p>

            <div className="mt-8 flex flex-col gap-10">
              {sections.map((section) => (
                <section key={section.id} aria-labelledby={section.id}>
                  <h2
                    id={section.id}
                    className="text-[20px] font-semibold tracking-[-0.015em] text-slate-950"
                  >
                    {section.heading}
                  </h2>
                  <div className="mt-3 flex flex-col gap-3 text-[15.5px] leading-[1.7] text-slate-600">
                    {section.paragraphs.map((text, idx) => (
                      <p key={idx}>{text}</p>
                    ))}
                  </div>
                </section>
              ))}
            </div>

            <div className="mt-12 border-t border-slate-200/80 pt-6 text-[14px] text-slate-600">
              Questions about this policy? Contact{" "}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="font-semibold text-[#1e47c2] underline-offset-4 hover:underline"
              >
                {SITE_CONFIG.email}
              </a>
              .
            </div>
          </article>
        </div>
      </div>
    </SubpageShell>
  );
}
