"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { DATABASE} from "@/db/data";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { ProjectCaseStudy } from "@/db/project-data";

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
      ? DATABASE.projects
      : DATABASE.projects.filter((project) => project.category === selected);

  return (
    <div className="relative flex flex-col gap-10 pb-8">
      <div className="grid content-start gap-6 md:min-h-[720px] md:grid-cols-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {filtered.map((project) => (
            <motion.article
              key={project.id}
              id={project.slug}
              layout={!reducedMotion}
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{
                duration: reducedMotion ? 0.15 : 0.28,
                ease: "easeOut",
              }}
              className="group scroll-mt-24 overflow-hidden rounded-[22px] border border-slate-200/90 bg-white/65 p-2.5 shadow-[0_2px_16px_-4px_rgba(15,23,42,0.06)] backdrop-blur-[2px] transition-all duration-300 hover:border-slate-300 hover:shadow-[0_12px_32px_-8px_rgba(15,23,42,0.12)]"
            >
              <Link
                href={`/contact-us?topic=${encodeURIComponent(`Similar to ${project.title}`)}`}
                aria-label={`${project.title} — ${project.category}. Inquire about similar work.`}
                className="block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e47c2]"
              >
                <div className="aspect-video w-full overflow-hidden rounded-[14px] border border-slate-200/70 bg-slate-100">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    width={1600}
                    height={900}
                    unoptimized={project.image.endsWith(".svg")}
                    sizes="(min-width: 768px) 540px, 100vw"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </div>

                <div className="flex items-center justify-between gap-3 px-2 pt-3 pb-1">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <h2 className="truncate text-[15.5px] font-semibold tracking-[-0.015em] text-slate-950">
                      {project.title}
                    </h2>
                    <span className="hidden shrink-0 text-[13px] text-slate-400 sm:inline">
                      &middot;
                    </span>
                    <span className="hidden shrink-0 text-[13px] text-slate-500 sm:inline">
                      {project.category}
                    </span>
                  </div>

                  <span className="inline-flex shrink-0 items-center gap-1 text-[13px] font-medium text-slate-500 transition-colors group-hover:text-[#1e47c2]">
                    <span className="font-mono text-[12.5px]">
                      {project.year}
                    </span>
                    <svg
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    >
                      <path d="M4.5 11.5 11.5 4.5" />
                      <path d="M5.5 4.5h6v6" />
                    </svg>
                  </span>
                </div>
              </Link>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>

      <div className="sticky bottom-6 z-20 mt-auto flex justify-center pt-2">
        <div
          role="group"
          aria-label="Filter projects by category"
          className="inline-flex max-w-full flex-wrap items-center justify-center gap-1 rounded-2xl border border-slate-200/90 bg-white/90 p-1.5 shadow-[0_8px_30px_rgb(15,23,42,0.12)] backdrop-blur-md"
        >
          {CATEGORIES.map((category, index) => {
            const isActive = selected === category;
            const prevIsActive =
              index > 0 && selected === CATEGORIES[index - 1];
            return (
              <div key={category} className="flex items-center">
                {index > 0 && !isActive && !prevIsActive && (
                  <span
                    aria-hidden="true"
                    className="mx-1 hidden h-4 w-px bg-slate-200 sm:block"
                  />
                )}
                <button
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setSelected(category)}
                  className={`inline-flex min-h-9 items-center gap-1.5 rounded-xl px-3.5 text-[13.5px] font-medium transition-colors ${
                    isActive
                      ? "bg-slate-950 text-white shadow-xs"
                      : "text-slate-600 hover:bg-slate-100/80 hover:text-slate-950"
                  }`}
                >
                  {category === "All" && (
                    <svg
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="size-3.5"
                      aria-hidden="true"
                    >
                      <path d="M8 2 14 5.5 8 9 2 5.5 8 2Z" />
                      <path d="M2 8.5 8 12l6-3.5" />
                      <path d="M2 11.5 8 15l6-3.5" />
                    </svg>
                  )}
                  {category}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
