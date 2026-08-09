"use server";

import { revalidatePath } from "next/cache";

import { createAdminClient } from "@/lib/supabase/admin";
import { isAdminUser } from "@/lib/actions/auth";

export type ProjectFormState = {
  error?: string;
};

function parseTags(value: FormDataEntryValue | null): string[] {
  if (!value || typeof value !== "string") return [];
  return value
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);
}

function toBoolean(value: FormDataEntryValue | null): boolean {
  return value === "on" || value === "true";
}

export async function createProject(
  _prevState: ProjectFormState,
  formData: FormData
): Promise<ProjectFormState> {
  if (!(await isAdminUser())) {
    return { error: "Unauthorized" };
  }

  const title = formData.get("title");
  if (!title || typeof title !== "string" || !title.trim()) {
    return { error: "Title is required." };
  }

  const supabase = createAdminClient();
  const { error } = await supabase.from("projects").insert({
    title: title.trim(),
    description: String(formData.get("description") ?? "").trim(),
    tech_stack: parseTags(formData.get("tech_stack")),
    image_url: String(formData.get("image_url") ?? "").trim() || null,
    live_url: String(formData.get("live_url") ?? "").trim() || null,
    github_url: String(formData.get("github_url") ?? "").trim() || null,
    featured: toBoolean(formData.get("featured")),
    sort_order: Number(formData.get("sort_order") ?? 0) || 0,
  });

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/");
  revalidatePath("/projects");
  revalidatePath("/admin/projects");
  return {};
}

export async function updateProject(
  id: string,
  _prevState: ProjectFormState,
  formData: FormData
): Promise<ProjectFormState> {
  if (!(await isAdminUser())) {
    return { error: "Unauthorized" };
  }

  const title = formData.get("title");
  if (!title || typeof title !== "string" || !title.trim()) {
    return { error: "Title is required." };
  }

  const supabase = createAdminClient();
  const { error } = await supabase
    .from("projects")
    .update({
      title: title.trim(),
      description: String(formData.get("description") ?? "").trim(),
      tech_stack: parseTags(formData.get("tech_stack")),
      image_url: String(formData.get("image_url") ?? "").trim() || null,
      live_url: String(formData.get("live_url") ?? "").trim() || null,
      github_url: String(formData.get("github_url") ?? "").trim() || null,
      featured: toBoolean(formData.get("featured")),
      sort_order: Number(formData.get("sort_order") ?? 0) || 0,
    })
    .eq("id", id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/");
  revalidatePath("/projects");
  revalidatePath("/admin/projects");
  return {};
}

export async function deleteProject(id: string): Promise<ProjectFormState> {
  if (!(await isAdminUser())) {
    return { error: "Unauthorized" };
  }

  const supabase = createAdminClient();
  const { error } = await supabase.from("projects").delete().eq("id", id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/");
  revalidatePath("/projects");
  revalidatePath("/admin/projects");
  return {};
}
