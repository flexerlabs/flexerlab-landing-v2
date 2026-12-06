"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { PROJECTS_DATA, type ProjectCaseStudy } from "@/data/data";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const CATEGORIES = [
  "All",
  "Web Platform",
  "Design System",
  "Developer Tooling",
] as const;

type CategoryFilter = (typeof CATEGORIES)[number];

export function ProjectsCatalog() {
  const [selected, setSelected] = useState<CategoryFilter>("All");
  const reducedMotion = useReducedMotion();

  const filtered: ProjectCaseStudy[] =
    selected === "All"
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((project) => project.category === selected);

  return (
    <div className="flex flex-col gap-10">
      <div
        role="group"
        aria-label="Filter projects by category"
        className="flex flex-wrap items-center gap-2"
      >
        {CATEGORIES.map((category) => {
          const isActive = selected === category;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={isActive}
              onClick={() => setSelected(category)}
              className={`inline-flex min-h-10 items-center rounded-lg border px-4 text-[13.5px] font-medium transition-colors ${isActive
                ? "border-[#1e47c2] bg-[#1e47c2] text-white"
                : "border-slate-300 bg-white text-slate-700 hover:border-[#1e47c2] hover:text-[#1e47c2]"
                }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {filtered.map((project) => (
            <motion.article
              key={project.id}
              id={project.slug}
              layout={!reducedMotion}
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: reducedMotion ? 0.15 : 0.28, ease: "easeOut" }}
              className="flex scroll-mt-24 flex-col justify-between gap-6 rounded-2xl border border-slate-200/90 bg-slate-50/50 p-6 sm:p-8"
            >
              <div className="flex flex-col gap-4">
                <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-slate-100">
                  <div className="aspect-video w-full overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      width={1600}
                      height={900}
                      unoptimized={project.image.endsWith(".svg")}
                      sizes="(min-width: 768px) 500px, 100vw"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-[13.5px] text-slate-500 lg:text-[14.5px]">
                  <span className="rounded-md border border-slate-200 bg-white px-2.5 py-0.5 font-medium text-slate-800">
                    {project.category}
                  </span>
                  <span className="font-mono">
                    {project.client} &middot; {project.year}
                  </span>
                </div>

                <h2 className="text-[22px] leading-[1.2] font-semibold tracking-[-0.02em] text-slate-950">
                  {project.title}
                </h2>

                <p className="text-[15.5px] leading-[1.6] text-slate-600 lg:text-[16px]">
                  {project.summary}
                </p>

                <p className="text-[14.5px] font-medium text-slate-900 lg:text-[15.5px]">
                  Outcome: {project.outcome}
                </p>
              </div>

              <div className="flex flex-col gap-5 border-t border-slate-200/80 pt-5">
                <dl className="grid grid-cols-3 gap-3">
                  {project.metrics.map((metric) => (
                    <div key={metric.label}>
                      <dt className="text-[12.5px] text-slate-500 lg:text-[13.5px]">
                        {metric.label}
                      </dt>
                      <dd className="mt-0.5 font-mono text-[15px] font-semibold text-slate-950 lg:text-[16px]">
                        {metric.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-slate-200/65 px-2.5 py-0.5 font-mono text-[12.5px] text-slate-700 lg:text-[13px]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/contact-us?topic=${encodeURIComponent(`Similar to ${project.title}`)}`}
                    className="inline-flex min-h-9 items-center text-[14px] font-semibold text-[#1e47c2] underline-offset-4 hover:underline lg:text-[14.5px]"
                  >
                    Inquire about similar work
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
