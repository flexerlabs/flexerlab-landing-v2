import Link from "next/link";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { PROJECTS_DATA } from "@/db/data";

export function ShowcaseSection() {
  const featured = PROJECTS_DATA.filter((project) => project.featured);

  return (
    <section
      aria-labelledby="showcase-heading"
      className="text-slate-900"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        <div className="border-x border-b border-slate-200/80 px-5 py-16 sm:px-8 sm:py-24">
          <ScrollReveal>
            <div
              data-reveal
              className="flex flex-wrap items-end justify-between gap-6"
            >
              <div className="flex flex-col gap-3">
                <h2
                  id="showcase-heading"
                  className="text-[clamp(1.65rem,3vw,2.35rem)] leading-[1.14] font-semibold tracking-[-0.03em] text-slate-950"
                >
                  Selected systems in production
                </h2>
                <p className="max-w-[50ch] text-[15.5px] leading-[1.6] text-slate-600">
                  Recent platforms, component libraries, and developer tools
                  shipped alongside our partner engineering teams.
                </p>
              </div>
              <Link
                href="/projects"
                className="inline-flex min-h-10 items-center rounded-lg border border-slate-300 bg-white px-4 text-[14px] font-medium text-slate-900 transition-colors hover:border-[#1e47c2] hover:text-[#1e47c2]"
              >
                View all case studies
              </Link>
            </div>

            <div className="mt-12 flex flex-col gap-8">
              {featured.map((project, index) => (
                <article
                  key={project.id}
                  data-reveal
                  className="grid gap-8 rounded-2xl border border-slate-200/90 bg-white/60 p-6 backdrop-blur-[2px] sm:p-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-center"
                >
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-wrap items-center gap-3 text-[13.5px] text-slate-500 lg:text-[14.5px]">
                      <span className="rounded-md border border-slate-200 bg-white px-2.5 py-0.5 font-medium text-slate-800">
                        {project.category}
                      </span>
                      <span>{project.client}</span>
                      <span className="font-mono">{project.year}</span>
                    </div>

                    <h3 className="text-[clamp(1.3rem,2.2vw,1.65rem)] leading-[1.2] font-semibold tracking-[-0.02em] text-slate-950">
                      {project.title}
                    </h3>

                    <p className="max-w-[56ch] text-[15.5px] leading-[1.6] text-slate-600 lg:text-[16px]">
                      {project.summary}
                    </p>

                    <p className="text-[14.5px] font-medium text-slate-900 lg:text-[15.5px]">
                      Outcome: {project.outcome}
                    </p>

                    <div className="mt-1 flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md bg-slate-200/65 px-2.5 py-1 font-mono text-[12.5px] text-slate-700 lg:text-[13.5px]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-xl border border-[#1e47c2]/15 bg-[#173ca6] p-6 text-white">
                    <div className="flex items-center justify-between border-b border-white/15 pb-3 text-[12.5px] text-blue-100 lg:text-[13.5px]">
                      <span className="font-mono">
                        0{index + 1} / MEASURED IMPACT
                      </span>
                      <span
                        aria-hidden="true"
                        className="size-2 rounded-full bg-[var(--accent-sun)]"
                      />
                    </div>
                    <dl className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-1">
                      {project.metrics.map((metric) => (
                        <div
                          key={metric.label}
                          className="flex items-baseline justify-between gap-3 border-b border-white/10 pb-3 last:border-b-0 last:pb-0 sm:flex-col sm:border-b-0 sm:pb-0 lg:flex-row lg:border-b lg:pb-3"
                        >
                          <dt className="text-[13.5px] text-blue-100/90 lg:text-[14.5px]">
                            {metric.label}
                          </dt>
                          <dd className="font-mono text-[18px] font-semibold tracking-[-0.02em] text-white">
                            {metric.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </article>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
