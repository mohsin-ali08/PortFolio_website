"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Save } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { TagInput } from "@/components/admin/tag-input";
import { ImageUpload } from "@/components/admin/image-upload";
import { createProject, updateProject } from "@/lib/actions/projects";
import type { Project } from "@/lib/types";

interface ProjectFormProps {
  project?: Project | null;
}

export function ProjectForm({ project }: ProjectFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [title, setTitle] = useState(project?.title ?? "");
  const [slug, setSlug] = useState(project?.slug ?? "");
  const [description, setDescription] = useState(project?.description ?? "");
  const [techStack, setTechStack] = useState(project?.tech_stack ?? []);
  const [imageUrl, setImageUrl] = useState(project?.image_url ?? "");
  const [liveUrl, setLiveUrl] = useState(project?.live_url ?? "");
  const [githubUrl, setGithubUrl] = useState(project?.github_url ?? "");
  const [featured, setFeatured] = useState(project?.featured ?? false);
  const [sortOrder, setSortOrder] = useState(
    project?.sort_order?.toString() ?? "0"
  );

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    startTransition(async () => {
      const formData = new FormData(event.currentTarget);

      const result = project
        ? await updateProject(project.id, {}, formData)
        : await createProject({}, formData);

      if (result.error) {
        toast.error(result.error);
        return;
      }

      toast.success(
        project ? "Project updated successfully" : "Project added successfully"
      );
      router.push("/admin/projects");
      router.refresh();
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="title" className="after:ml-0.5 after:text-destructive after:content-['*']">
            Title
          </Label>
          <Input
            id="title"
            name="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Portfolio Website"
            required
          />
        </div>

        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="slug">Slug</Label>
          <Input
            id="slug"
            name="slug"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            placeholder="auto-generated from title — e.g. inventory-dashboard"
          />
          <p className="text-xs text-muted-foreground">
            Used in the project URL (/projects/&lt;slug&gt;). Leave blank to
            generate it automatically from the title.
          </p>
        </div>

        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            name="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe what this project does…"
            rows={4}
          />
        </div>

        <div className="space-y-2 sm:col-span-2">
          <Label>Tech Stack</Label>
          <TagInput
            value={techStack}
            onChange={setTechStack}
            placeholder="Add technologies…"
          />
          <input type="hidden" name="tech_stack" value={techStack.join(",")} />
        </div>

        <div className="space-y-2 sm:col-span-2">
          <Label>Image</Label>
          <ImageUpload value={imageUrl} onChange={setImageUrl} />
          <input type="hidden" name="image_url" value={imageUrl} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="live_url">Live URL</Label>
          <Input
            id="live_url"
            name="live_url"
            value={liveUrl}
            onChange={(e) => setLiveUrl(e.target.value)}
            placeholder="https://example.com"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="github_url">GitHub URL</Label>
          <Input
            id="github_url"
            name="github_url"
            value={githubUrl}
            onChange={(e) => setGithubUrl(e.target.value)}
            placeholder="https://github.com/username/repo"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-6">
        <div className="flex items-center gap-2">
          <Checkbox
            id="featured"
            name="featured"
            checked={featured}
            onCheckedChange={(checked) => setFeatured(checked === true)}
          />
          <Label htmlFor="featured" className="cursor-pointer">
            Featured
          </Label>
        </div>

        <div className="flex items-center gap-2">
          <Label htmlFor="sort_order">Sort order</Label>
          <Input
            id="sort_order"
            name="sort_order"
            type="number"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="w-24"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Button type="submit" disabled={isPending}>
          {isPending ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Saving…
            </>
          ) : (
            <>
              <Save />
              {project ? "Update Project" : "Add Project"}
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
