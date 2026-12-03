import { ScrollReveal } from "@/components/animations/scroll-reveal";

const PRINCIPLES = [
  {
    title: "Typed from database to DOM",
    detail:
      "Strict TypeScript, validated schemas, and explicit server/client boundaries prevent entire classes of runtime regressions before code merges.",
  },
  {
    title: "Accessible by default",
    detail:
      "Keyboard navigation, screen-reader landmarks, high-contrast focus rings, and tiered reduced-motion support are engineered into every primitive.",
  },
  {
    title: "Measured for real networks",
    detail:
      "Minimal client JavaScript, Server Components by default, and disciplined asset budgets keep Core Web Vitals fast on mid-tier devices.",
  },
] as const;

export function IntroductionSection() {
  return (
    <section
      aria-labelledby="intro-heading"
      className="bg-white text-slate-900"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        <div className="border-x border-b border-slate-200/80 px-5 py-16 sm:px-8 sm:py-24">
          <ScrollReveal className="grid gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-16">
            <div data-reveal className="flex flex-col gap-5">
              <h2
                id="intro-heading"
                className="max-w-[18ch] text-[clamp(1.75rem,3.4vw,2.65rem)] leading-[1.12] font-semibold tracking-[-0.03em] text-slate-950 text-balance"
              >
                Precision engineering without the agency bloat.
              </h2>
              <p className="max-w-[46ch] text-[16px] leading-[1.65] text-slate-600 text-pretty">
                Most software slows down because early architectural shortcuts
                compound. FlexerLabs embeds senior product engineers directly
                with your team to design, build, and document systems that stay
                calm under growth.
              </p>
            </div>

            <div className="flex flex-col divide-y divide-slate-200/80 border-t border-slate-200/80 lg:border-t-0">
              {PRINCIPLES.map((item) => (
                <div
                  key={item.title}
                  data-reveal
                  className="py-6 first:pt-6 lg:first:pt-0 last:pb-0"
                >
                  <h3 className="text-[16.5px] font-semibold tracking-[-0.01em] text-slate-950 lg:text-[17.5px]">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-[52ch] text-[15px] leading-[1.6] text-slate-600 lg:text-[16px]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
