import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { TESTIMONIALS_DATA } from "@/constants/site-config";

const DELIVERY_STANDARDS = [
  { label: "Core Web Vitals target", value: "90+ Lighthouse" },
  { label: "Accessibility baseline", value: "WCAG 2.2 AA" },
  { label: "Typical delivery window", value: "4–10 weeks" },
] as const;

export function TestimonialsSection() {
  return (
    <section
      aria-labelledby="testimonials-heading"
      className="bg-slate-50/70 text-slate-900"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        <div className="border-x border-b border-slate-200/80 bg-white px-5 py-16 sm:px-8 sm:py-24">
          <ScrollReveal>
            <div data-reveal className="flex flex-col gap-3">
              <h2
                id="testimonials-heading"
                className="text-[clamp(1.65rem,3vw,2.35rem)] leading-[1.14] font-semibold tracking-[-0.03em] text-slate-950"
              >
                Trusted by engineering leaders
              </h2>
              <p className="max-w-[48ch] text-[15.5px] leading-[1.6] text-slate-600">
                Feedback from technical founders and platform heads we have
                partnered with.
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {TESTIMONIALS_DATA.map((item) => (
                <figure
                  key={item.author}
                  data-reveal
                  className="flex flex-col justify-between gap-6 rounded-xl border border-slate-200/90 bg-slate-50/40 p-6"
                >
                  <blockquote className="text-[15px] leading-[1.65] text-slate-800">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                  <figcaption className="border-t border-slate-200/80 pt-4">
                    <div className="text-[14px] font-semibold text-slate-950">
                      {item.author}
                    </div>
                    <div className="text-[13px] text-slate-500">
                      {item.role}, {item.company}
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>

            <dl
              data-reveal
              className="mt-10 grid divide-y divide-slate-200/80 rounded-xl border border-slate-200/90 bg-slate-50/60 sm:grid-cols-3 sm:divide-x sm:divide-y-0"
            >
              {DELIVERY_STANDARDS.map((stat) => (
                <div key={stat.label} className="px-6 py-5">
                  <dt className="text-[13px] text-slate-500">{stat.label}</dt>
                  <dd className="mt-1 font-mono text-[20px] font-semibold tracking-[-0.02em] text-slate-950">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
