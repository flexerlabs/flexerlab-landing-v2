"use client";

import { useEffect } from "react";
import Link from "next/link";
import { SubpageWrapper } from "@/components/layout/SubPageWrapper";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <SubpageWrapper
      title="Something went wrong."
      description="An unexpected error interrupted this page. You can retry loading it or return to the home page."
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        <div className="border-x border-b border-slate-200/80 px-5 py-16 sm:px-8 sm:py-24">
          <div
            role="alert"
            className="max-w-[54ch] rounded-2xl border border-slate-200/90 bg-white/60 p-6 backdrop-blur-[2px] sm:p-8"
          >
            <h2 className="text-[19px] font-semibold tracking-[-0.015em] text-slate-950 lg:text-[20px]">
              Unable to render this view
            </h2>
            <p className="mt-2.5 text-[15px] leading-[1.6] text-slate-600 lg:text-[16px]">
              If the issue persists, please share the reference code below with
              our engineering team.
            </p>

            {error.digest ? (
              <p className="mt-4 inline-block rounded-md border border-slate-200 bg-white px-3 py-1 font-mono text-[13px] text-slate-700 lg:text-[13.5px]">
                Reference: {error.digest}
              </p>
            ) : null}

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={reset}
                className="inline-flex min-h-11 items-center rounded-xl bg-[#1e47c2] px-5 text-[14.5px] font-semibold text-white transition-colors hover:bg-[#173ca6] lg:text-[15px]"
              >
                Try again
              </button>
              <Link
                href="/"
                className="inline-flex min-h-11 items-center rounded-xl border border-slate-300 bg-white px-5 text-[14.5px] font-medium text-slate-900 transition-colors hover:border-[#1e47c2] hover:text-[#1e47c2] lg:text-[15px]"
              >
                Return home
              </Link>
              <Link
                href="/contact-us"
                className="inline-flex min-h-11 items-center px-3 text-[14.5px] font-semibold text-[#1e47c2] underline-offset-4 hover:underline lg:text-[15px]"
              >
                Contact support
              </Link>
            </div>
          </div>
        </div>
      </div>
    </SubpageWrapper>
  );
}
