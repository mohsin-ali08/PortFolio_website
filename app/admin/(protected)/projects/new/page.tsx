import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { ProjectForm } from "@/components/admin/project-form";
import { PageHeader } from "@/components/page-header";

export const metadata = {
  title: "New Project — Admin",
};

export default function NewProjectPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <Link
        href="/admin/projects"
        className="mb-6 inline-flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Back to projects
      </Link>
      <PageHeader title="Add New Project" description="Create a new project entry." />
      <div className="mt-8 rounded-xl border bg-card p-6 sm:p-8">
        <ProjectForm />
      </div>
    </div>
  );
}
