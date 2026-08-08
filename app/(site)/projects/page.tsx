import type { Metadata } from "next";

import { createClient } from "@/lib/supabase/server";
import { PageHeader } from "@/components/page-header";
import { ProjectGrid } from "@/components/project-grid";
import { EmptyState } from "@/components/empty-state";
import { FadeIn } from "@/components/fade-in";

export async function generateMetadata(): Promise<Metadata> {
  const supabase = await createClient();
  const { data: profile } = await supabase
    .from("profile")
    .select("name, tagline")
    .maybeSingle();

  const name = profile?.name ?? "Mohsin Ali";
  const tagline = profile?.tagline ?? "Frontend Developer";

  return {
    title: "Projects",
    description: `A collection of projects built by ${name}, ${tagline}.`,
    openGraph: {
      title: `Projects — ${name}`,
      description: `A collection of projects built by ${name}, ${tagline}.`,
    },
  };
}

export default async function ProjectsPage() {
  const supabase = await createClient();

  const { data } = await supabase
    .from("projects")
    .select("*")
    .order("sort_order");

  const projects = data ?? [];

  return (
    <div>
      <FadeIn>
        <PageHeader
          eyebrow="Work"
          title="Projects"
          description="A collection of things I've built — web apps, dashboards, and tools I'm proud of."
        />
      </FadeIn>

      {projects.length === 0 ? (
        <FadeIn>
          <div className="mt-10">
            <EmptyState
              title="No projects yet"
              description="Add projects to your database to see them here."
            />
          </div>
        </FadeIn>
      ) : (
        <ProjectGrid projects={projects} />
      )}
    </div>
  );
}
