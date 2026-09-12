import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ExternalLink, FolderGit2 } from "lucide-react";

import { createClient } from "@/lib/supabase/server";
import { PageHeader } from "@/components/page-header";
import { FadeIn } from "@/components/fade-in";
import { EmptyState } from "@/components/empty-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GithubIcon } from "@/components/brand-icons";
import type { Project } from "@/lib/types";

// A URL segment is either our readable slug or the raw project id (the fallback
// used before the slug column is backfilled). Look up by slug first, then id.
const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

async function fetchProject(
  supabase: Awaited<ReturnType<typeof createClient>>,
  slugOrId: string
): Promise<Project | null> {
  const bySlug = await supabase
    .from("projects")
    .select("*")
    .eq("slug", slugOrId)
    .maybeSingle();
  if (bySlug.data) return bySlug.data as Project;

  if (UUID_RE.test(slugOrId)) {
    const byId = await supabase
      .from("projects")
      .select("*")
      .eq("id", slugOrId)
      .maybeSingle();
    if (byId.data) return byId.data as Project;
  }

  return null;
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const supabase = await createClient();
  const data = await fetchProject(supabase, params.slug);

  if (!data) {
    return { title: "Project not found" };
  }

  const description =
    (data.description ?? "").trim().slice(0, 160) || `Project: ${data.title}`;

  return {
    title: data.title,
    description,
    openGraph: {
      title: data.title,
      description,
    },
  };
}

const BackToProjects = () => (
  <Link
    href="/projects"
    className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
  >
    <ArrowLeft className="size-4" />
    Back to Projects
  </Link>
);

export default async function ProjectDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const supabase = await createClient();
  const project = await fetchProject(supabase, params.slug);

  if (!project) {
    return (
      <div>
        <FadeIn>
          <BackToProjects />
        </FadeIn>
        <FadeIn>
          <div className="mt-10">
            <EmptyState
              title="Project not found"
              description="This project doesn't exist or may have been removed. Head back to browse the rest."
            />
          </div>
        </FadeIn>
      </div>
    );
  }

  const hasLinks = Boolean(project.live_url || project.github_url);

  return (
    <div>
      <FadeIn>
        <BackToProjects />
      </FadeIn>

      <FadeIn>
        <div className="mt-6">
          <PageHeader eyebrow="Project" title={project.title} />
        </div>
      </FadeIn>

      <FadeIn>
        <div className="relative mt-8 aspect-video overflow-hidden rounded-2xl border border-border">
          {project.image_url ? (
            <Image
              src={project.image_url}
              alt={project.title}
              fill
              sizes="(max-width: 768px) 100vw, 800px"
              className="object-cover"
              priority
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-primary/15 to-primary/5">
              <FolderGit2 className="size-12 text-primary/60" />
            </div>
          )}
        </div>
      </FadeIn>

      {hasLinks && (
        <FadeIn>
          <div className="mt-6 flex flex-wrap gap-3">
            {project.live_url && (
              <Button asChild variant="gold">
                <a
                  href={project.live_url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink />
                  Live Demo
                </a>
              </Button>
            )}
            {project.github_url && (
              <Button asChild variant="outline">
                <a
                  href={project.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <GithubIcon className="size-4" />
                  GitHub Repo
                </a>
              </Button>
            )}
          </div>
        </FadeIn>
      )}

      {project.tech_stack.length > 0 && (
        <FadeIn>
          <section className="mt-10">
            <h2 className="text-sm font-medium uppercase tracking-widest text-primary">
              Tech Stack
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.tech_stack.map((tech) => (
                <Badge key={tech} variant="secondary" className="max-w-full">
                  {tech}
                </Badge>
              ))}
            </div>
          </section>
        </FadeIn>
      )}

      {project.description && (
        <FadeIn>
          <section className="mt-10 max-w-2xl">
            <h2 className="text-sm font-medium uppercase tracking-widest text-primary">
              About this project
            </h2>
            <p className="mt-3 whitespace-pre-line break-words leading-relaxed text-muted-foreground">
              {project.description}
            </p>
          </section>
        </FadeIn>
      )}
    </div>
  );
}
