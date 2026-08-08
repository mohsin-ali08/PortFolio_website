"use client";

import { FadeIn } from "@/components/fade-in";
import { SectionHeading } from "@/components/section-heading";
import { ProjectGrid } from "@/components/project-grid";
import { EmptyState } from "@/components/empty-state";
import type { Project } from "@/lib/types";

export function FeaturedProjects({ projects }: { projects: Project[] }) {
  return (
    <section className="scroll-mt-24 py-20">
      <FadeIn>
        <SectionHeading eyebrow="Projects" title="Featured Work" />
      </FadeIn>

      {projects.length === 0 ? (
        <FadeIn>
          <div className="mt-10">
            <EmptyState
              title="No featured projects yet"
              description="Mark projects as featured in your database to show them here."
            />
          </div>
        </FadeIn>
      ) : (
        <ProjectGrid projects={projects} />
      )}
    </section>
  );
}
