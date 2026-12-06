"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import Image from "next/image";

const MIN_DISPLAY_MS = 650;
const REDUCED_DISPLAY_MS = 200;

export function InitialLoader() {
  const [isVisible, setIsVisible] = useState(true);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    let timerId: number | undefined;
    let settled = false;

    const finish = () => {
      if (settled) return;
      settled = true;
      const delay = reducedMotion ? REDUCED_DISPLAY_MS : MIN_DISPLAY_MS;
      timerId = window.setTimeout(() => {
        setIsVisible(false);
      }, delay);
    };

    if (document.readyState === "complete") {
      finish();
    } else {
      window.addEventListener("load", finish, { once: true });
      // Fallback so slow third-party assets never stall the entry screen
      timerId = window.setTimeout(finish, 1400);
    }

    return () => {
      window.removeEventListener("load", finish);
      if (timerId !== undefined) {
        window.clearTimeout(timerId);
      }
    };
  }, [reducedMotion]);

  return (
    <AnimatePresence>
      {isVisible ? (
        <motion.div
          key="initial-loader"
          role="status"
          aria-live="polite"
          aria-label="Loading FlexerLabs"
          initial={{ opacity: 1 }}
          exit={
            reducedMotion
              ? { opacity: 0, transition: { duration: 0.15, ease: "easeOut" } }
              : {
                  opacity: 0,
                  y: -10,
                  transition: {
                    duration: 0.36,
                    ease: [0.22, 1, 0.36, 1],
                  },
                }
          }
          className="hero-stage pointer-events-auto fixed inset-0 z-50 flex flex-col overflow-hidden text-white"
        >
          <div className="mx-auto flex w-full max-w-[1160px] flex-1 px-4 sm:px-6">
            <div className="relative flex flex-1 flex-col items-center justify-center border-x border-[var(--hero-rail)] px-5 py-16 sm:px-8">
              <div
                aria-hidden="true"
                className="hero-dot-matrix pointer-events-none absolute inset-0 opacity-50"
              />

              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-6 start-0 flex size-4 -translate-x-1/2 -translate-y-1/2 items-center justify-center text-[13px] leading-none font-light text-[var(--hero-cross)] select-none"
              >
                +
              </span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-6 start-full flex size-4 -translate-x-1/2 -translate-y-1/2 items-center justify-center text-[13px] leading-none font-light text-[var(--hero-cross)] select-none"
              >
                +
              </span>

              <div className="relative z-10 flex flex-col items-center gap-6 text-center">
                <motion.div
                  initial={reducedMotion ? false : { opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    duration: reducedMotion ? 0.12 : 0.32,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex size-14 items-center justify-center rounded-2xl border border-white/25 bg-white/10 shadow-[0_14px_34px_rgb(9,20,62,0.28)]"
                >
                  <Image src="/logo/logo.png" alt="logo" width={28} height={28} />
                  {/* <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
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
                </motion.div>

                <div className="flex flex-col items-center gap-1.5">
                  <p className="text-[18px] font-semibold tracking-[-0.02em] text-white">
                    FlexerLabs
                  </p>
                  <p className="font-mono text-[12.5px] text-[var(--ink-muted-on-blue)]">
                    Initializing&hellip;
                  </p>
                </div>

                <div
                  aria-hidden="true"
                  className="h-1 w-44 overflow-hidden rounded-full bg-white/15"
                >
                  <motion.div
                    initial={{ scaleX: reducedMotion ? 1 : 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{
                      duration: reducedMotion ? 0 : 0.6,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="h-full w-full origin-left rounded-full bg-[var(--accent-sun)]"
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
