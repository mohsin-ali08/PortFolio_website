"use client";

import { FadeIn } from "@/components/fade-in";
import { ProjectCard } from "@/components/project-card";
import type { Project } from "@/lib/types";

export function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <div className="mt-10 grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
      {projects.map((project, index) => (
        <FadeIn
          key={project.id}
          delay={(index % 3) * 0.08}
          className="h-full min-w-0"
        >
          <ProjectCard project={project} />
        </FadeIn>
      ))}
    </div>
  );
}
