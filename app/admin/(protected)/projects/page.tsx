import Link from "next/link";
import { Plus } from "lucide-react";

import { createClient } from "@/lib/supabase/server";
import type { Project } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { PageHeader } from "@/components/page-header";
import { EmptyState } from "@/components/empty-state";
import { AdminRowActions } from "@/components/admin/admin-row-actions";

export const metadata = {
  title: "Projects — Admin",
};

export default async function AdminProjectsPage() {
  const supabase = await createClient();

  const { data } = await supabase
    .from("projects")
    .select("*")
    .order("sort_order", { ascending: true });

  const projects = (data ?? []) as Project[];

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <PageHeader
          title="Projects"
          description="Manage the projects displayed on your site."
        />
        <Button asChild>
          <Link href="/admin/projects/new">
            <Plus />
            Add New
          </Link>
        </Button>
      </div>

      <div className="mt-8">
        {projects.length === 0 ? (
          <div className="rounded-xl border bg-card">
            <EmptyState
              title="No projects yet"
              description="Add your first project to get started."
            />
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl border bg-card">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Title</TableHead>
                  <TableHead>Tech Stack</TableHead>
                  <TableHead className="w-24">Featured</TableHead>
                  <TableHead className="w-20">Sort</TableHead>
                  <TableHead className="w-28 text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {projects.map((project) => (
                  <TableRow key={project.id}>
                    <TableCell className="max-w-[18rem]">
                      <div className="font-medium">{project.title}</div>
                      <div className="truncate text-xs text-muted-foreground">
                        {project.description || "No description"}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {project.tech_stack.slice(0, 3).map((tech) => (
                          <Badge key={tech} variant="secondary">
                            {tech}
                          </Badge>
                        ))}
                        {project.tech_stack.length > 3 && (
                          <Badge variant="outline">
                            +{project.tech_stack.length - 3}
                          </Badge>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="whitespace-nowrap">
                      {project.featured ? (
                        <Badge>Featured</Badge>
                      ) : (
                        <span className="text-xs text-muted-foreground">—</span>
                      )}
                    </TableCell>
                    <TableCell className="whitespace-nowrap text-sm text-muted-foreground">
                      {project.sort_order}
                    </TableCell>
                    <TableCell className="text-right">
                      <AdminRowActions
                        editHref={`/admin/projects/${project.id}/edit`}
                        deleteKind="project"
                        id={project.id}
                        itemName="Project"
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </div>
    </div>
  );
}
