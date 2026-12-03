import Link from "next/link";
import { SubpageWrapper } from "@/components/layout/SubPageWrapper";

export default function NotFound() {
  return (
    <SubpageWrapper
      title="Page not found."
      description="The route you requested does not exist or may have moved."
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        <div className="border-x border-b border-slate-200/80 px-5 py-16 sm:px-8 sm:py-24">
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/"
              className="inline-flex min-h-11 items-center rounded-xl bg-[#1e47c2] px-5 text-[14.5px] font-semibold text-white transition-colors hover:bg-[#173ca6]"
            >
              Return home
            </Link>
            <Link
              href="/contact-us"
              className="inline-flex min-h-11 items-center rounded-xl border border-slate-300 bg-white px-5 text-[14.5px] font-medium text-slate-900 transition-colors hover:border-[#1e47c2] hover:text-[#1e47c2]"
            >
              Contact FlexerLabs
            </Link>
          </div>
        </div>
      </div>
    </SubpageWrapper>
  );
}
