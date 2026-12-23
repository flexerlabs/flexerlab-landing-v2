"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { SERVICE_PRICING_PLANS } from "@/db/data";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M3.5 8.5 6.5 11.5 12.5 4.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M3.5 8h9m0 0L9 4.5M12.5 8 9 11.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const PLAN_ICONS: Record<string, React.ReactNode> = {
  "landing-page-website-planning": (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect
        x="3"
        y="4"
        width="18"
        height="16"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path
        d="M3 9h18M9 9v11"
        stroke="currentColor"
        strokeWidth="1.75"
      />
    </svg>
  ),
  "ai-automation-system": (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.1 2.1m8.6 8.6 2.1 2.1m0-12.8-2.1 2.1m-8.6 8.6-2.1 2.1"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <circle cx="12" cy="12" r="3.5" stroke="currentColor" strokeWidth="1.75" />
    </svg>
  ),
};

export function ServicePricingSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="pricing"
      aria-labelledby="service-pricing-heading"
      className="text-slate-900"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        <div className="border-x border-b border-slate-200/80 bg-white/35 backdrop-blur-[2px]">
          <ScrollReveal>
            <div
              data-reveal
              className="flex flex-wrap items-end justify-between gap-6 border-b border-slate-200/80 px-5 py-12 sm:px-8 sm:py-16"
            >
              <div className="flex flex-col gap-3">
                <h2
                  id="service-pricing-heading"
                  className="text-[clamp(1.65rem,3vw,2.35rem)] leading-[1.14] font-semibold tracking-[-0.03em] text-slate-950"
                >
                  Services &amp; transparent pricing
                </h2>
                <p className="max-w-[52ch] text-[15.5px] leading-[1.6] text-slate-600">
                  Two clearly scoped engagements built for founders and teams
                  who want predictable investment, senior engineering, and clean
                  handoffs.
                </p>
              </div>
              <Link
                href="/contact-us"
                className="inline-flex min-h-10 items-center rounded-lg border border-slate-300 bg-white px-4 text-[14px] font-medium text-slate-900 transition-colors hover:border-[#1e47c2] hover:text-[#1e47c2]"
              >
                Request a custom scope
              </Link>
            </div>

            <div className="px-5 py-10 sm:p-8 sm:py-14">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                {SERVICE_PRICING_PLANS.map((plan) => {
                  const isFeatured = plan.featured;

                  return (
                    <article
                      key={plan.id}
                      id={plan.slug}
                      data-reveal
                      className={
                        isFeatured
                          ? "relative flex min-w-0 flex-col justify-between gap-8 overflow-hidden rounded-2xl border border-[#1e47c2]/25 bg-[#173ca6] p-6 text-white sm:p-8"
                          : "relative flex min-w-0 flex-col justify-between gap-8 rounded-2xl border border-slate-200/90 bg-white/65 p-6 text-slate-900 sm:p-8"
                      }
                    >
                      {isFeatured && (
                        <div
                          aria-hidden="true"
                          className="hero-dot-matrix pointer-events-none absolute inset-0 opacity-35"
                        />
                      )}

                      <div className="relative z-10 flex flex-col gap-6">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <span
                            className={
                              isFeatured
                                ? "inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/10 px-2.5 py-1 text-[13px] font-medium text-white"
                                : "inline-flex items-center gap-2 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[13px] font-medium text-slate-700"
                            }
                          >
                            <span
                              className={
                                isFeatured ? "text-[var(--accent-sun)]" : "text-[#1e47c2]"
                              }
                            >
                              {PLAN_ICONS[plan.id]}
                            </span>
                            <span>{plan.category}</span>
                          </span>

                          <span
                            className={
                              isFeatured
                                ? "font-mono text-[13px] text-blue-100"
                                : "font-mono text-[13px] text-slate-500"
                            }
                          >
                            {plan.timeline}
                          </span>
                        </div>

                        <div className="flex flex-col gap-2.5">
                          <h3
                            className={
                              isFeatured
                                ? "text-[clamp(1.35rem,2.2vw,1.7rem)] leading-[1.18] font-semibold tracking-[-0.02em] text-white"
                                : "text-[clamp(1.35rem,2.2vw,1.7rem)] leading-[1.18] font-semibold tracking-[-0.02em] text-slate-950"
                            }
                          >
                            {plan.title}
                          </h3>
                          <p
                            className={
                              isFeatured
                                ? "max-w-[46ch] text-[15px] leading-[1.6] text-[var(--ink-muted-on-blue)] lg:text-[15.5px]"
                                : "max-w-[46ch] text-[15px] leading-[1.6] text-slate-600 lg:text-[15.5px]"
                            }
                          >
                            {plan.summary}
                          </p>
                        </div>

                        <div
                          className={
                            isFeatured
                              ? "flex flex-wrap items-baseline justify-between gap-3 border-y border-white/15 py-5"
                              : "flex flex-wrap items-baseline justify-between gap-3 border-y border-slate-200/80 py-5"
                          }
                        >
                          <div className="flex items-baseline gap-2.5">
                            <span
                              className={
                                isFeatured
                                  ? "text-[clamp(2rem,3.4vw,2.65rem)] leading-none font-semibold tracking-[-0.035em] text-white"
                                  : "text-[clamp(2rem,3.4vw,2.65rem)] leading-none font-semibold tracking-[-0.035em] text-slate-950"
                              }
                            >
                              {plan.price}
                            </span>
                            <span
                              className={
                                isFeatured
                                  ? "text-[13.5px] font-medium text-blue-100"
                                  : "text-[13.5px] font-medium text-slate-500"
                              }
                            >
                              {plan.priceLabel}
                            </span>
                          </div>
                        </div>

                        <div>
                          <h4
                            className={
                              isFeatured
                                ? "text-[13.5px] font-semibold text-white"
                                : "text-[13.5px] font-semibold text-slate-950"
                            }
                          >
                            What is included
                          </h4>
                          <ul
                            className={
                              isFeatured
                                ? "mt-3.5 flex flex-col gap-2.5 text-[14.5px] text-blue-50 lg:text-[15px]"
                                : "mt-3.5 flex flex-col gap-2.5 text-[14.5px] text-slate-700 lg:text-[15px]"
                            }
                          >
                            {plan.deliverables.map((item) => (
                              <li key={item} className="flex items-start gap-2.5">
                                <CheckIcon
                                  className={
                                    isFeatured
                                      ? "mt-0.5 shrink-0 text-[var(--accent-sun)]"
                                      : "mt-0.5 shrink-0 text-[#1e47c2]"
                                  }
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="relative z-10 flex flex-col gap-4">
                        <p
                          className={
                            isFeatured
                              ? "text-[13.5px] leading-[1.55] text-blue-100/90"
                              : "text-[13.5px] leading-[1.55] text-slate-500"
                          }
                        >
                          <span
                            className={
                              isFeatured
                                ? "font-semibold text-white"
                                : "font-semibold text-slate-800"
                            }
                          >
                            Best for:
                          </span>{" "}
                          {plan.idealFor}
                        </p>

                        <motion.div
                          whileTap={reducedMotion ? undefined : { scale: 0.98 }}
                        >
                          <Link
                            href={`/contact-us?topic=${encodeURIComponent(plan.title)}`}
                            className={
                              isFeatured
                                ? "cta-primary inline-flex min-h-11 w-full items-center justify-between gap-3 rounded-xl bg-white ps-5 pe-2.5 py-2 text-[15px] font-semibold text-slate-950 shadow-[0_14px_34px_rgb(9,20,62,0.28)]"
                                : "inline-flex min-h-11 w-full items-center justify-between gap-3 rounded-xl border border-slate-950 bg-slate-950 ps-5 pe-2.5 py-2 text-[15px] font-semibold text-white transition-colors hover:border-[#1e47c2] hover:bg-[#1e47c2]"
                            }
                          >
                            <span>{plan.ctaLabel}</span>
                            <span
                              aria-hidden="true"
                              className={
                                isFeatured
                                  ? "inline-flex size-7 items-center justify-center rounded-lg bg-[var(--accent-sun)] text-slate-950"
                                  : "inline-flex size-7 items-center justify-center rounded-lg bg-white/15 text-white"
                              }
                            >
                              <ArrowIcon />
                            </span>
                          </Link>
                        </motion.div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
