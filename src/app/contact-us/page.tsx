import { Suspense } from "react";
import { SubpageWrapper } from "@/components/layout/SubPageWrapper";
import { CONTACT_DETAILS } from "@/db/data";
import { ContactForm } from "./_components/contact-form";

export default function ContactUsPage() {
  return (
    <SubpageWrapper
      title="Start a conversation."
      description="Tell us what you are building or modernizing. You will hear back directly from a senior engineer within one business day."
    >

        <section className="mx-auto max-w-[1160px] px-4 sm:px-6" aria-label="Contact details and inquiry form">
          <div className="grid gap-12 border-x border-b border-slate-200/80 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:gap-16">
            <div>
              <Suspense
                fallback={
                  <div className="h-[520px] rounded-2xl border border-slate-200 bg-white/60 p-6 text-[14px] text-slate-500 backdrop-blur-[2px]">
                    Loading inquiry form...
                  </div>
                }
              >
                <ContactForm />
              </Suspense>
            </div>

            <aside
              aria-label="Direct contact information"
              className="flex flex-col gap-8 rounded-2xl border border-slate-200/90 bg-white/60 p-6 backdrop-blur-[2px] sm:p-8 lg:self-start"
            >
              <div>
                <h2 className="text-[16px] font-semibold text-slate-950">
                  Direct channels
                </h2>
                <dl className="mt-4 flex flex-col gap-4 text-[15px] lg:text-[15.5px]">
                  <div>
                    <dt className="text-[13px] font-medium text-slate-500 lg:text-[13.5px]">
                      Email
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={`mailto:${CONTACT_DETAILS.email}`}
                        className="font-semibold text-[#1e47c2] underline-offset-4 hover:underline"
                      >
                        {CONTACT_DETAILS.email}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[13px] font-medium text-slate-500 lg:text-[13.5px]">
                      Response window
                    </dt>
                    <dd className="mt-0.5 text-slate-800">
                      {CONTACT_DETAILS.responseTime}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[13px] font-medium text-slate-500 lg:text-[13.5px]">
                      Operating hubs
                    </dt>
                    <dd className="mt-0.5 text-slate-800">
                      {CONTACT_DETAILS.location}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="border-t border-slate-200/80 pt-6">
                <h3 className="text-[14.5px] font-semibold text-slate-950 lg:text-[15.5px]">
                  What happens next
                </h3>
                <ol className="mt-3 flex flex-col gap-2.5 text-[14.5px] leading-[1.55] text-slate-600 lg:text-[15px]">
                  {CONTACT_DETAILS.nextSteps.map((step, index) => (
                    <li key={step}>
                      {index + 1}. {step}
                    </li>
                  ))}
                </ol>
              </div>
            </aside>
          </div>
        </section >
      
    </SubpageWrapper>
  );
}
