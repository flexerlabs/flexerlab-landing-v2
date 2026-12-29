import { DATABASE } from "@/db/data";
import Image from "next/image";
import Link from "next/link";

function Crosshair({ className }: { className: string }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute flex size-4 -translate-x-1/2 -translate-y-1/2 items-center justify-center text-[13px] leading-none font-light text-[var(--hero-cross)] select-none ${className}`}
    >
      +
    </span>
  );
}

export function HeroSection() {

  const siteData = DATABASE.site 
  return (
    <section aria-labelledby="hero-heading" className="relative">
      <div className="relative mx-auto max-w-[1160px] px-4 sm:px-6">
        <div className="relative border-x border-[var(--hero-rail)]">
          <div
            aria-hidden="true"
            className="hero-dot-matrix pointer-events-none absolute inset-0 opacity-65"
          />

          <Crosshair className="top-16 start-0" />
          <Crosshair className="top-16 start-full" />

          <div className="relative z-10 mx-auto flex max-w-[740px] flex-col items-center px-4 pt-28 pb-6 text-center sm:pt-32 sm:pb-8">
            <Link
              href="/projects"
              style={{ "--reveal-delay": "0ms" } as React.CSSProperties}
              className="hero-reveal inline-flex min-h-9 items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-[13.5px] font-medium text-white transition-colors hover:bg-white/15 lg:text-[14.5px]"
            >
              <span className="rounded-full bg-[var(--accent-sun)] px-2.5 py-0.5 text-[12px] font-semibold text-slate-950 lg:text-[12.5px]">
                New
              </span>
              <span>Systems engineered to ship</span>
            </Link>

            <h1
              id="hero-heading"
              tabIndex={-1}
              style={{ "--reveal-delay": "60ms" } as React.CSSProperties}
              className="hero-reveal mt-6 max-w-[17ch] text-[clamp(2.35rem,5.2vw,4.15rem)] leading-[1.06] font-semibold tracking-[-0.03em] text-white text-balance focus:outline-none"
            >
             {siteData.tagline} 
            </h1>

            <p
              style={{ "--reveal-delay": "120ms" } as React.CSSProperties}
              className="hero-reveal mt-5 max-w-[48ch] text-[clamp(1rem,1.35vw,1.125rem)] leading-[1.6] text-[var(--ink-muted-on-blue)] text-pretty"
            >
              FlexerLabs designs and builds dependable web platforms, design
              systems, and developer tools engineered for clarity from day one.
            </p>

            <div
              style={{ "--reveal-delay": "180ms" } as React.CSSProperties}
              className="hero-reveal mt-8 flex flex-wrap items-center justify-center gap-3"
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
                href="/projects"
                className="cta-secondary inline-flex min-h-11 items-center justify-center rounded-xl border border-white/25 bg-white/10 px-5 py-2 text-[15px] font-medium text-white"
              >
                View Projects
              </Link>
            </div>
          </div>

          <div
            style={{ "--reveal-delay": "220ms" } as React.CSSProperties}
            className="hero-reveal relative z-10 mx-auto w-full max-w-[760px] px-2 pb-10 sm:px-6 sm:pb-14"
          >
            <Image
              src="/hero-assembly.svg"
              alt="Isometric modular engineering assembly in white ceramic and cobalt blue showing precision dials, tactile switches, status indicators, and an interlocking module hovering above its alignment pins."
              width={760}
              height={410}
              priority
              unoptimized
              className="mx-auto block h-auto w-full select-none"
            />
          </div>
        </div>
      </div>

      <div className="text-slate-900">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-x border-b border-slate-200/80 px-5 py-5 text-[14px] text-slate-600 sm:px-8 lg:text-[15px]">
            <p className="font-medium text-slate-900">
              Focused product engineering, built to stay maintainable.
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-slate-500">
              <span>Web Platforms</span>
              <span>Design Systems</span>
              <span>Developer Tooling</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
