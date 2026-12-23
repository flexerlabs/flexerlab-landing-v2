import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { DATABASE } from "@/db/data";

export function ProjectsGridSection() {
  return (
    <section
      id="works-grid"
      aria-labelledby="works-grid-heading"
      className="text-slate-900"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        <div className="border-x border-b border-slate-200/80 bg-white/35 backdrop-blur-[2px]">
          <ScrollReveal>
            <div
              data-reveal
              className="flex flex-wrap items-end justify-between gap-6 border-b border-slate-200/80 px-5 py-12 sm:px-8 sm:py-16"
            >
              <div className="flex flex-col gap-3">
                <h2
                  id="works-grid-heading"
                  className="text-[clamp(1.65rem,3vw,2.35rem)] leading-[1.14] font-semibold tracking-[-0.03em] text-slate-950"
                >
                  Selected works in view
                </h2>
                <p className="max-w-[50ch] text-[15.5px] leading-[1.6] text-slate-600">
                  Visual snapshots from shipped interfaces, design token
                  systems, and engineering consoles.
                </p>
              </div>
              <Link
                href="/projects"
                className="inline-flex min-h-10 items-center rounded-lg border border-slate-300 bg-white px-4 text-[14px] font-medium text-slate-900 transition-colors hover:border-[#1e47c2] hover:text-[#1e47c2]"
              >
                Explore all projects
              </Link>
            </div>

            <div className="px-5 py-10 sm:p-8 sm:py-14">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {DATABASE.projects.map((project) => (
                  <article
                    key={project.id}
                    data-reveal
                    className="group flex min-w-0 flex-col justify-between gap-5 rounded-2xl border border-slate-200/90 bg-white/65 p-4 transition-colors hover:border-slate-300 sm:p-5"
                  >
                    <Link
                      href={`/projects#${project.slug}`}
                      aria-label={`View ${project.title} case study`}
                      className="block overflow-hidden rounded-xl border border-slate-200/80 bg-slate-100"
                    >
                      <div className="aspect-video w-full overflow-hidden">
                        <Image
                          src={project.image}
                          alt={project.imageAlt}
                          width={1600}
                          height={900}
                          unoptimized={project.image.endsWith(".svg")}
                          sizes="(min-width: 768px) 520px, 100vw"
                          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                        />
                      </div>
                    </Link>

                    <div className="flex items-center justify-between gap-3 px-1 pb-1">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <h3 className="truncate text-[16.5px] leading-[1.25] font-semibold tracking-[-0.015em] text-slate-950">
                          {project.title}
                        </h3>
                        <span className="hidden shrink-0 rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[12px] font-medium text-slate-700 sm:inline-block">
                          {project.category}
                        </span>
                      </div>

                      <Link
                        href={`/projects#${project.slug}`}
                        className="inline-flex min-h-9 shrink-0 items-center text-[13.5px] font-semibold text-[#1e47c2] underline-offset-4 hover:underline"
                      >
                        View
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
