import Image from "next/image";

export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading page"
      className="hero-stage relative flex min-h-dvh flex-1 flex-col overflow-x-clip text-white"
    >
      <div className="mx-auto flex w-full max-w-[1160px] flex-1 px-4 sm:px-6">
        <div className="relative flex flex-1 flex-col items-center justify-center border-x border-[var(--hero-rail)] px-5 py-16 sm:px-8">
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

          <div className="relative z-10 flex flex-col items-center gap-6 text-center">
            <div className="relative flex size-14 items-center justify-center rounded-2xl border border-white/25 bg-white/10 shadow-[0_14px_34px_rgb(9,20,62,0.28)]">
              {/* <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="motion-safe:animate-pulse"
              >
                <path
                  d="M12 2.5 20.5 7.25v9.5L12 21.5l-8.5-4.75v-9.5L12 2.5Z"
                  fill="rgb(255 255 255 / 0.14)"
                  stroke="#ffffff"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <path
                  d="M12 7.5 16.5 10v4.5L12 17l-4.5-2.5V10L12 7.5Z"
                  fill="#ffffff"
                />
              </svg> */}
              <Image src="/logo/logo.png" alt="logo" width={25} height={25}/> 
            </div>

            <div className="flex flex-col items-center gap-2">
              <p className="text-[16px] font-semibold tracking-[-0.015em] text-white">
                FlexerLabs
              </p>
              <p className="font-mono text-[13px] text-[var(--ink-muted-on-blue)]">
                Loading workspace&hellip;
              </p>
            </div>

            <div
              aria-hidden="true"
              className="h-1 w-44 overflow-hidden rounded-full bg-white/15"
            >
              <div className="h-full w-1/2 rounded-full bg-[var(--accent-sun)] motion-safe:animate-[pulse_1.4s_ease-in-out_infinite] motion-reduce:w-2/3" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
