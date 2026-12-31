import Link from "next/link";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { SubpageWrapper } from "@/components/layout/SubPageWrapper";
import { siteConfig } from "@/config/site.config";
import { DATABASE, PROCESS_STEPS } from "@/db/data";
import { CalEmbed } from "./_components/cal-embed";

export default function ServicesPage() {
  const calendlyUrl =
    siteConfig.meeting.meetingLink || "https://calendly.com/flexerrlabs/30min";
  const calLink =
    siteConfig.meeting.calLink ||
    (siteConfig.meeting.meetingLink?.includes("cal.com")
      ? siteConfig.meeting.meetingLink
      : "flexerlabs/15-mins-talk-with-flexerlabs");

  return (
    <SubpageWrapper
      title="Engineering services built around clarity."
      description="We partner with founders and product teams to ship AI automation, high-converting landing pages, and dependable mobile applications."
    >
      <section aria-labelledby="services-list-heading">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
          <div className="border-x border-b border-slate-200/80 px-5 py-14 sm:px-8 sm:py-20">
            <h2 id="services-list-heading" className="sr-only">
              Service offerings
            </h2>

            <ScrollReveal className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {DATABASE.services.map((service, index) => (
                <article
                  key={service.id}
                  id={service.slug}
                  data-reveal
                  className="scroll-mt-24 flex flex-col justify-between gap-6 rounded-2xl border border-slate-200/90 bg-white/60 p-6 backdrop-blur-[2px] transition-colors hover:border-slate-300 sm:p-7"
                >
                  <div className="flex flex-col gap-3.5">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-[12.5px] font-semibold text-[#1e47c2] lg:text-[13px]">
                        0{index + 1}
                      </span>
                      <span className="font-mono text-[12.5px] font-medium text-slate-500 lg:text-[13px]">
                        {service.timeline}
                      </span>
                    </div>
                    <h3 className="text-[clamp(1.25rem,2vw,1.5rem)] leading-[1.2] font-semibold tracking-[-0.02em] text-slate-950">
                      {service.title}
                    </h3>
                    <p className="text-[15px] leading-[1.6] text-slate-600">
                      {service.summary}
                    </p>
                    <p className="text-[14px] leading-[1.55] text-slate-500">
                      <span className="font-medium text-slate-800">
                        Best suited for:
                      </span>{" "}
                      {service.idealFor}
                    </p>
                  </div>

                  <div className="flex flex-col justify-between rounded-xl border border-slate-200/80 bg-white/50 p-5">
                    <div>
                      <h4 className="text-[13px] font-semibold text-slate-950 lg:text-[13.5px]">
                        Included deliverables
                      </h4>
                      <ul className="mt-3.5 flex flex-col gap-2.5 text-[14px] text-slate-700">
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
                    </div>
                    <div className="mt-5 flex flex-col gap-2.5 border-t border-slate-200/80 pt-4">
                      <Link
                        href={calendlyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Register for ${service.title} on Calendly`}
                        className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-lg bg-[#173ca6] px-4 text-[14px] font-semibold text-white transition-colors hover:bg-[#1e47c2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e47c2]"
                      >
                        <span>Register on Calendly</span>
                        <svg
                          viewBox="0 0 16 16"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="size-3.5 shrink-0"
                          aria-hidden="true"
                        >
                          <path d="M4.5 11.5 11.5 4.5" />
                          <path d="M5.5 4.5h6v6" />
                        </svg>
                      </Link>
                      <Link
                        href={`/contact-us?topic=${encodeURIComponent(service.title)}`}
                        className="inline-flex min-h-8 items-center justify-center text-[13.5px] font-medium text-[#1e47c2] underline-offset-4 hover:underline"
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

      <section aria-labelledby="process-heading">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
          <div className="border-x border-b border-slate-200/80 bg-white/40 px-5 py-14 backdrop-blur-[2px] sm:px-8 sm:py-20">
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
                    className="flex flex-col gap-3 rounded-xl border border-slate-200/90 bg-white/60 p-5 backdrop-blur-[2px]"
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

      <section id="schedule-call" aria-labelledby="schedule-call-heading" className="scroll-mt-24">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
          <div className="border-x border-b border-slate-200/80 px-5 py-14 sm:px-8 sm:py-20">
            <ScrollReveal>
              <div data-reveal className="max-w-[54ch]">
                <h2
                  id="schedule-call-heading"
                  className="text-[clamp(1.5rem,2.8vw,2.15rem)] leading-[1.15] font-semibold tracking-[-0.025em] text-slate-950"
                >
                  Schedule a scoping call
                </h2>
                <p className="mt-3 text-[15.5px] leading-[1.6] text-slate-600">
                  Pick a time directly on our calendar to walk through your
                  architecture, timeline, and delivery goals.
                </p>
              </div>

              <div data-reveal className="mt-10">
                <CalEmbed calLink={calLink} />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </SubpageWrapper>
  );
}
