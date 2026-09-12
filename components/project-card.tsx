"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, ExternalLink, FolderGit2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GithubIcon } from "@/components/brand-icons";
import type { Project } from "@/lib/types";

export function ProjectCard({ project }: { project: Project }) {
  // Prefer the readable slug, but fall back to the id so the card still opens
  // its detail page even before the slug column has been backfilled.
  const detailHref = `/projects/${project.slug ?? project.id}`;
  const visibleTech = project.tech_stack.slice(0, 4);
  const hiddenTechCount = project.tech_stack.length - visibleTech.length;

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className="card-surface card-surface-hover group flex h-full flex-col overflow-hidden"
    >
      <div className="relative aspect-video overflow-hidden">
        {project.image_url ? (
          <Image
            src={project.image_url}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-primary/15 to-primary/5">
            <FolderGit2 className="size-10 text-primary/60" />
          </div>
        )}
      </div>

      <div className="flex min-h-0 flex-1 flex-col p-5">
        <h3 className="line-clamp-2 min-h-[3.5rem] break-words text-lg font-semibold leading-7">
          {project.title}
        </h3>
        <p
          title={project.description}
          className="mt-2 line-clamp-2 min-h-[2.5rem] overflow-hidden break-words text-sm leading-5 text-muted-foreground"
        >
          {project.description}
        </p>

        <div className="mt-4 flex min-h-[3.25rem] flex-wrap content-start gap-2">
          {visibleTech.map((tech) => (
            <Badge key={tech} variant="secondary" className="max-w-full">
              {tech}
            </Badge>
          ))}
          {hiddenTechCount > 0 && (
            <Badge variant="secondary">+{hiddenTechCount}</Badge>
          )}
        </div>

        {/* Footer pinned to the bottom (mt-auto) so actions align across cards. */}
        <div className="mt-auto flex flex-wrap items-center gap-3 pt-5">
          {(project.live_url || project.github_url) && (
            // Raised above the stretched detail link so these external links
            // stay clickable.
            <div className="relative z-10 flex flex-wrap gap-2">
              {project.live_url && (
                <Button asChild size="sm" variant="outline">
                  <a
                    href={project.live_url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink />
                    Live
                  </a>
                </Button>
              )}
              {project.github_url && (
                <Button asChild size="sm" variant="outline">
                  <a
                    href={project.github_url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <GithubIcon className="size-4" />
                    GitHub
                  </a>
                </Button>
              )}
            </div>
          )}

          {/* Stretched link: the after:inset-0 pseudo-element makes the whole
              card clickable while remaining a single, accessible anchor. */}
          <Link
            href={detailHref}
            aria-label={`View project: ${project.title}`}
            className="ml-auto inline-flex items-center gap-1 text-sm font-medium text-primary after:absolute after:inset-0"
          >
            View Project
            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
