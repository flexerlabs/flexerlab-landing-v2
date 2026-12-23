import Link from "next/link";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { DATABASE } from "@/db/data";

export function LogoSection() {

  const siteData = DATABASE.site
  return (
    <section
      aria-label={`${siteData.name} brand showcase`}
      className="relative overflow-x-clip text-slate-950"
    >
      {/* Upper white stage with oversized chrome logo resting on the horizon line */}
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        <div className="relative border-x border-slate-200/80 px-4 pt-16 pb-0 sm:px-8 sm:pt-24 md:pt-28">
          <ScrollReveal
            yOffset={16}
            duration={0.75}
            className="relative z-10 flex flex-col items-center"
          >
            <div
              data-reveal
              className="flex flex-wrap items-end justify-center gap-3 select-none sm:gap-5 md:gap-7"
            >
              <svg
                viewBox="0 0 100 100"
                fill="none"
                aria-hidden="true"
                className="mb-[0.06em] h-[clamp(3rem,8.5vw,6.25rem)] w-auto shrink-0 drop-shadow-[0_10px_18px_rgb(15,23,42,0.16)]"
              >
                <defs>
                  <linearGradient
                    id="flexer-chrome-mark"
                    x1="0%"
                    y1="0%"
                    x2="18%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#0f172a" />
                    <stop offset="22%" stopColor="#475569" />
                    <stop offset="38%" stopColor="#f8fafc" />
                    <stop offset="50%" stopColor="#1e293b" />
                    <stop offset="68%" stopColor="#cbd5e1" />
                    <stop offset="84%" stopColor="#020617" />
                    <stop offset="100%" stopColor="#64748b" />
                  </linearGradient>
                </defs>
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  fill="url(#flexer-chrome-mark)"
                  stroke="#94a3b8"
                  strokeOpacity="0.45"
                  strokeWidth="0.75"
                  d="M16 4 H84 A14 14 0 0 1 84 32 H16 A14 14 0 0 1 16 4 Z M84 8.5 A9.5 9.5 0 1 0 84 27.5 A9.5 9.5 0 1 0 84 8.5 Z M16 36 H64 A14 14 0 0 1 64 64 H16 A14 14 0 0 1 16 36 Z M64 40.5 A9.5 9.5 0 1 0 64 59.5 A9.5 9.5 0 1 0 64 40.5 Z M16 68 H44 A14 14 0 0 1 44 96 H16 A14 14 0 0 1 16 68 Z M44 72.5 A9.5 9.5 0 1 0 44 91.5 A9.5 9.5 0 1 0 44 72.5 Z"
                />
              </svg>

              <span
                className="bg-clip-text text-[clamp(2.75rem,9.5vw,7.25rem)] leading-[0.82] font-semibold tracking-[-0.045em] text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(176deg, #020617 0%, #334155 20%, #f1f5f9 36%, #0f172a 52%, #94a3b8 67%, #020617 84%, #475569 100%)",
                  WebkitTextStroke: "1px rgba(148, 163, 184, 0.35)",
                  filter: "drop-shadow(0 8px 16px rgba(15, 23, 42, 0.14))",
                }}
              >
                {siteData.name}
              </span>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* Lower studio surface below the horizon line */}
      <div className="relative border-t border-slate-200/90 bg-slate-900/[0.03]">
        {/* Soft ambient ground shadow cast by the chrome wordmark */}
        <div
          aria-hidden="true"
          className="pointer-events-none mx-auto h-6 w-[min(760px,82%)] -translate-y-px opacity-55"
          style={{
            background:
              "radial-gradient(50% 100% at 50% 0%, rgba(15, 23, 42, 0.14) 0%, rgba(15, 23, 42, 0) 100%)",
          }}
        />

        <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
          <div className="border-x border-slate-200/80 px-5 pt-6 pb-14 sm:px-8 sm:pt-8 sm:pb-20">
            <ScrollReveal
              yOffset={14}
              duration={0.65}
              className="mx-auto flex max-w-[520px] flex-col items-center text-center"
            >
              <p
                data-reveal
                className="max-w-[44ch] text-[15px] leading-[1.6] text-slate-600 text-pretty sm:text-[16px]"
              >
                We commit fully to every project, delivering dependable software
                that reflects your product vision.
              </p>

              <div data-reveal className="mt-7">
                <Link
                  href="/contact-us"
                  className="inline-flex min-h-11 items-center justify-center rounded-xl bg-slate-950 px-6 py-2.5 text-[14.5px] font-semibold text-white shadow-[0_10px_24px_rgb(15,23,42,0.16)] transition-[transform,background-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-slate-800 hover:shadow-[0_14px_28px_rgb(15,23,42,0.22)] active:translate-y-0"
                >
                  Book a 15min Call
                </Link>
              </div>

              <p
                data-reveal
                className="mt-6 text-[14px] text-slate-500 sm:text-[14.5px]"
              >
                or Email us at{" "}
                <a
                  href={`mailto:${siteData.email}`}
                  className="font-medium text-slate-800 underline decoration-slate-300 underline-offset-4 transition-colors hover:text-[#1e47c2] hover:decoration-[#1e47c2]"
                >
                  {siteData.email}
                </a>
              </p>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
