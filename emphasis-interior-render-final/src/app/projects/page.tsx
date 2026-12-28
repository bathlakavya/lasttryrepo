import type { Metadata } from "next";
import { api } from "@/lib/api";
import { PLACEHOLDER_PROJECTS } from "@/lib/constants";
import { ProjectsClient } from "@/components/projects/ProjectsClient";

export const metadata: Metadata = {
  title: "Projects Portfolio",
  description:
    "Explore residential, commercial, modular kitchen, bedroom, and office interior design projects by Emphasis Interior in Patna, Bihar.",
};

export const dynamic = "force-dynamic";

export default async function ProjectsPage() {
  let projects = PLACEHOLDER_PROJECTS;
  try {
    const res = await api.getProjects();
    if (res.configured && res.projects.length > 0) projects = res.projects;
  } catch {
    // Fallback placeholders when backend is offline
  }

  return (
    <section className="mx-auto max-w-[1440px] px-5 sm:px-10 pt-32 pb-24">
      <div className="mb-12">
        <p className="text-[10px] uppercase tracking-[0.32em] text-gold mb-3">
          Archive • Patna, Bihar
        </p>
        <h1 className="font-serif text-4xl sm:text-6xl font-light text-ivory">
          Selected Projects
        </h1>
        <p className="mt-4 max-w-2xl text-sm text-ivory-muted leading-relaxed">
          Browse our portfolio freely by category. Sign in on any project dossier to unlock
          full design concepts, materials, finishes, and estimate guidance.
        </p>
      </div>
      <ProjectsClient initialProjects={projects} />
    </section>
  );
}
