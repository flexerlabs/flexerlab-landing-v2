import type { ReactNode } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

interface SubpageWrapperProps {
  title: string;
  description: string;
  children: ReactNode;
}

export function SubpageWrapper({
  title,
  description,
  children,
}: SubpageWrapperProps) {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-white">
      <div className="hero-stage relative overflow-x-clip text-white">
        
        <Header />

        <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
          <div className="relative border-x border-[var(--hero-rail)] px-5 pt-28 pb-12 sm:px-8 sm:pt-32 sm:pb-16">
            <div
              aria-hidden="true"
              className="hero-dot-matrix pointer-events-none absolute inset-0 opacity-50"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-16 start-0 flex size-4 -translate-x-1/2 -translate-y-1/2 items-center justify-center text-[13px] leading-none font-light text-[var(--hero-cross)] select-none"
            >
              +
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-16 start-full flex size-4 -translate-x-1/2 -translate-y-1/2 items-center justify-center text-[13px] leading-none font-light text-[var(--hero-cross)] select-none"
            >
              +
            </span>

            <div className="relative z-10 max-w-[680px]">
              <h1
                id="main-heading"
                tabIndex={-1}
                className="text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.08] font-semibold tracking-[-0.03em] text-white text-balance focus:outline-none"
              >
                {title}
              </h1>
              <p className="mt-4 max-w-[54ch] text-[clamp(1rem,1.25vw,1.1rem)] leading-[1.6] text-[var(--ink-muted-on-blue)] text-pretty">
                {description}
              </p>
            </div>
          </div>
        </div>
      </div>

      <main className="flex-1 bg-white text-slate-900">{children}</main>

      <Footer />
    </div>
  );
}
