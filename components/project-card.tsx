"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ExternalLink, FolderGit2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GithubIcon } from "@/components/brand-icons";
import type { Project } from "@/lib/types";

export function ProjectCard({ project }: { project: Project }) {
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

      <div className="flex flex-1 flex-col p-5">
        <h3 className="break-words text-lg font-semibold">{project.title}</h3>
        <p className="mt-2 flex-1 break-words text-sm text-muted-foreground">
          {project.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.tech_stack.map((tech) => (
            <Badge key={tech} variant="secondary" className="max-w-full">
              {tech}
            </Badge>
          ))}
        </div>

        {(project.live_url || project.github_url) && (
          <div className="mt-5 flex flex-wrap gap-2">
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
      </div>
    </motion.article>
  );
}
