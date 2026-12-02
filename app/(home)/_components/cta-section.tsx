import Link from "next/link";
import { ScrollReveal } from "@/components/animations/scroll-reveal";

export function CtaSection() {
  return (
    <section
      aria-labelledby="cta-heading"
      className="hero-stage relative overflow-x-clip text-white"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        <div className="relative border-x border-[var(--hero-rail)] px-5 py-16 sm:px-8 sm:py-24">
          <div
            aria-hidden="true"
            className="hero-dot-matrix pointer-events-none absolute inset-0 opacity-50"
          />

          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 start-0 flex size-4 -translate-x-1/2 -translate-y-1/2 items-center justify-center text-[13px] leading-none font-light text-[var(--hero-cross)] select-none"
          >
            +
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 start-full flex size-4 -translate-x-1/2 -translate-y-1/2 items-center justify-center text-[13px] leading-none font-light text-[var(--hero-cross)] select-none"
          >
            +
          </span>

          <ScrollReveal className="relative z-10 mx-auto flex max-w-[680px] flex-col items-center text-center">
            <h2
              id="cta-heading"
              data-reveal
              className="text-[clamp(1.85rem,3.8vw,3rem)] leading-[1.1] font-semibold tracking-[-0.03em] text-white text-balance"
            >
              Ready to build a system your team can ship with confidence?
            </h2>
            <p
              data-reveal
              className="mt-4 max-w-[46ch] text-[16px] leading-[1.6] text-[var(--ink-muted-on-blue)] text-pretty"
            >
              Share your product goals or architectural bottlenecks. We will
              respond within one business day with a clear next step.
            </p>

            <div
              data-reveal
              className="mt-8 flex flex-wrap items-center justify-center gap-3"
            >
              <Link
                href="/contact-us"
                className="cta-primary inline-flex min-h-11 items-center gap-3 rounded-xl bg-white ps-5 pe-2.5 py-2 text-[15px] font-semibold text-slate-950 shadow-[0_14px_34px_rgb(9,20,62,0.28)]"
              >
                <span>Start a Project</span>
                <span
                  aria-hidden="true"
                  className="inline-flex size-7 items-center justify-center rounded-lg bg-[var(--accent-sun)] text-slate-950"
                >
                  <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M3.5 8h9m0 0L9 4.5M12.5 8 9 11.5"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </Link>

              <Link
                href="/services"
                className="cta-secondary inline-flex min-h-11 items-center justify-center rounded-xl border border-white/25 bg-white/10 px-5 py-2 text-[15px] font-medium text-white"
              >
                Explore Services
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
