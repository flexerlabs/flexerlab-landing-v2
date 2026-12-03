import Link from "next/link";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { SubpageWrapper } from "@/components/layout/SubPageWrapper";
import { PROCESS_STEPS, SERVICES_DATA } from "@/data/data";

export default function ServicesPage() {
  return (
    <SubpageWrapper
      title="Engineering services built around clarity."
      description="We partner with product and platform teams to ship dependable web applications, design systems, and internal developer tooling."
    >
      <section aria-labelledby="services-list-heading">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
          <div className="border-x border-b border-slate-200/80 px-5 py-14 sm:px-8 sm:py-20">
            <h2 id="services-list-heading" className="sr-only">
              Service offerings
            </h2>

            <ScrollReveal className="flex flex-col divide-y divide-slate-200/80">
              {SERVICES_DATA.map((service) => (
                <article
                  key={service.id}
                  id={service.slug}
                  data-reveal
                  className="grid gap-8 py-10 first:pt-0 last:pb-0 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-12"
                >
                  <div className="flex flex-col gap-3">
                    <span className="font-mono text-[13px] font-medium text-[#1e47c2] lg:text-[14px]">
                      Typical timeline: {service.timeline}
                    </span>
                    <h3 className="text-[clamp(1.35rem,2.4vw,1.75rem)] leading-[1.2] font-semibold tracking-[-0.02em] text-slate-950">
                      {service.title}
                    </h3>
                    <p className="max-w-[48ch] text-[15.5px] leading-[1.65] text-slate-600 lg:text-[16.5px]">
                      {service.summary}
                    </p>
                    <p className="mt-1 text-[14.5px] text-slate-500 lg:text-[15.5px]">
                      <span className="font-medium text-slate-800">
                        Best suited for:
                      </span>{" "}
                      {service.idealFor}
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-200/90 bg-slate-50/60 p-6">
                    <h4 className="text-[13.5px] font-semibold text-slate-950 lg:text-[14.5px]">
                      Included deliverables
                    </h4>
                    <ul className="mt-4 flex flex-col gap-3 text-[14.5px] text-slate-700 lg:text-[15.5px]">
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 size-1.5 shrink-0 rounded-full bg-[#1e47c2]"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6 border-t border-slate-200/80 pt-4">
                      <Link
                        href={`/contact-us?topic=${encodeURIComponent(service.title)}`}
                        className="inline-flex min-h-9 items-center text-[14.5px] font-semibold text-[#1e47c2] underline-offset-4 hover:underline lg:text-[15px]"
                      >
                        Discuss {service.title.toLowerCase()}
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section aria-labelledby="process-heading" className="bg-slate-50/70">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
          <div className="border-x border-b border-slate-200/80 bg-white px-5 py-14 sm:px-8 sm:py-20">
            <ScrollReveal>
              <div data-reveal className="max-w-[54ch]">
                <h2
                  id="process-heading"
                  className="text-[clamp(1.5rem,2.8vw,2.15rem)] leading-[1.15] font-semibold tracking-[-0.025em] text-slate-950"
                >
                  How engagements run
                </h2>
                <p className="mt-3 text-[15.5px] leading-[1.6] text-slate-600">
                  A structured four-phase cadence designed to keep stakeholders
                  aligned and code shipping continuously.
                </p>
              </div>

              <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {PROCESS_STEPS.map((item) => (
                  <li
                    key={item.step}
                    data-reveal
                    className="flex flex-col gap-3 rounded-xl border border-slate-200/90 bg-slate-50/50 p-5"
                  >
                    <span className="font-mono text-[13.5px] font-semibold text-[#1e47c2] lg:text-[14px]">
                      {item.step}
                    </span>
                    <h3 className="text-[16.5px] font-semibold text-slate-950 lg:text-[17.5px]">
                      {item.title}
                    </h3>
                    <p className="text-[14.5px] leading-[1.6] text-slate-600 lg:text-[15.5px]">
                      {item.description}
                    </p>
                  </li>
                ))}
              </ol>

              <div
                data-reveal
                className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#1e47c2]/20 bg-[#173ca6] p-6 text-white sm:p-8"
              >
                <div>
                  <h3 className="text-[19px] font-semibold tracking-[-0.015em]">
                    Have a specific scope in mind?
                  </h3>
                  <p className="mt-1 text-[14.5px] text-blue-100">
                    Tell us about your timeline and stack, and we will prepare a
                    tailored milestone plan.
                  </p>
                </div>
                <Link
                  href="/contact-us"
                  className="cta-primary inline-flex min-h-11 items-center rounded-xl bg-white px-5 text-[14.5px] font-semibold text-slate-950"
                >
                  Book a Scoping Call
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </SubpageWrapper>
  );
}
