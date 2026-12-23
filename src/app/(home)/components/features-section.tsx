"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { SERVICES_DATA } from "@/db/data";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  "web-platforms": (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.75" />
      <path d="M3 9h18M9 9v11" stroke="currentColor" strokeWidth="1.75" />
    </svg>
  ),
  "design-systems": (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="3" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.75" />
      <rect x="13" y="3" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.75" />
      <rect x="3" y="13" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.75" />
      <path d="M17 13v8M13 17h8" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  ),
  "developer-tooling": (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.75" />
      <path d="m8 10 3 2.5L8 15M13 15h4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  "architecture-audits": (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.75" />
      <path d="M12 12 16 8M12 7v1M7 12h1M17 12h-1" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  ),
};

export function FeaturesSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="features-heading"
      className="text-slate-900"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        <div className="border-x border-b border-slate-200/80 bg-white/40 backdrop-blur-[2px]">
          <ScrollReveal>
            <div
              data-reveal
              className="flex flex-wrap items-end justify-between gap-6 border-b border-slate-200/80 px-5 py-12 sm:px-8 sm:py-16"
            >
              <div className="flex flex-col gap-3">
                <h2
                  id="features-heading"
                  className="text-[clamp(1.65rem,3vw,2.35rem)] leading-[1.14] font-semibold tracking-[-0.03em] text-slate-950"
                >
                  Core capabilities
                </h2>
                <p className="max-w-[50ch] text-[15.5px] leading-[1.6] text-slate-600">
                  Focused engagements structured around clear deliverables,
                  clean handoffs, and measurable reliability.
                </p>
              </div>
              <Link
                href="/services"
                className="inline-flex min-h-10 items-center rounded-lg border border-slate-300 bg-white px-4 text-[14px] font-medium text-slate-900 transition-colors hover:border-[#1e47c2] hover:text-[#1e47c2]"
              >
                Explore all services
              </Link>
            </div>

            <div className="grid grid-cols-1 divide-y divide-slate-200/80 md:grid-cols-2 md:divide-x md:divide-y-0">
              {SERVICES_DATA.map((service, index) => (
                <article
                  key={service.id}
                  data-reveal
                  className={`flex flex-col justify-between gap-6 p-6 sm:p-8 ${index >= 2 ? "md:border-t md:border-slate-200/80" : ""
                    }`}
                >
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between gap-4">
                      <span className="inline-flex size-10 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-[#1e47c2]">
                        {SERVICE_ICONS[service.id]}
                      </span>
                      <span className="font-mono text-[13px] text-slate-500 lg:text-[14px]">
                        {service.timeline}
                      </span>
                    </div>

                    <h3 className="text-[19px] font-semibold tracking-[-0.015em] text-slate-950 lg:text-[20px]">
                      {service.title}
                    </h3>

                    <p className="max-w-[46ch] text-[15px] leading-[1.6] text-slate-600 lg:text-[16px]">
                      {service.summary}
                    </p>

                    <ul className="mt-1 flex flex-col gap-2 text-[14px] text-slate-700 lg:text-[15px]">
                      {service.deliverables.slice(0, 3).map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 size-1.5 shrink-0 rounded-full bg-[#1e47c2]"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <motion.div
                      whileTap={reducedMotion ? undefined : { scale: 0.98 }}
                      className="inline-block"
                    >
                      <Link
                        href={`/services#${service.slug}`}
                        className="inline-flex min-h-9 items-center text-[14px] font-semibold text-[#1e47c2] underline-offset-4 hover:underline lg:text-[15px]"
                      >
                        View scope details
                      </Link>
                    </motion.div>
                  </div>
                </article>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
