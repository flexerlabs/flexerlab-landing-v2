import { SubpageWrapper } from "@/components/layout/SubPageWrapper";
import { ProjectsCatalog } from "./_components/projects-catalog";

export default function ProjectsPage() {
  return (
    <SubpageWrapper
      title="Selected work and measurable outcomes."
      description="Production web platforms, design systems, and developer tools built in close partnership with product engineering teams."
    >
      <section aria-label="Project case studies">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
          <div className="border-x border-b border-slate-200/80 px-5 py-14 sm:px-8 sm:py-20">
            <ProjectsCatalog />
          </div>
        </div>
      </section>
    </SubpageWrapper>
  );
}
