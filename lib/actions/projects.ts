"use server";

import { revalidatePath } from "next/cache";

import { createAdminClient } from "@/lib/supabase/admin";
import { isAdminUser } from "@/lib/actions/auth";
import { slugify } from "@/lib/utils";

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

// Builds a URL-friendly, unique slug for a project. Reads the existing slugs so
// a new/renamed project can't collide with one already in the table; on a
// collision it appends -2, -3, … until it finds a free slug.
async function generateUniqueSlug(
  supabase: ReturnType<typeof createAdminClient>,
  desired: string,
  excludeId?: string
): Promise<string> {
  const root = slugify(desired) || "project";

  const { data } = await supabase.from("projects").select("id, slug");
  const taken = new Set<string>(
    (data ?? [])
      .filter((row) => row.slug && (!excludeId || row.id !== excludeId))
      .map((row) => row.slug as string)
  );

  if (!taken.has(root)) return root;

  let suffix = 2;
  while (taken.has(`${root}-${suffix}`)) suffix += 1;
  return `${root}-${suffix}`;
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
  const providedSlug = String(formData.get("slug") ?? "").trim();
  const slug = await generateUniqueSlug(supabase, providedSlug || title.trim());

  const { error } = await supabase.from("projects").insert({
    title: title.trim(),
    slug,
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

  // Keep the existing slug stable so previously shared links don't break —
  // only regenerate when the admin explicitly changes it or the row has none.
  const { data: existing } = await supabase
    .from("projects")
    .select("slug")
    .eq("id", id)
    .maybeSingle();

  const providedSlug = String(formData.get("slug") ?? "").trim();
  let slug: string = existing?.slug ?? "";
  if (providedSlug) {
    const desired = slugify(providedSlug);
    if (desired && desired !== existing?.slug) {
      slug = await generateUniqueSlug(supabase, desired, id);
    }
  } else if (!slug) {
    slug = await generateUniqueSlug(supabase, title.trim(), id);
  }

  const { error } = await supabase
    .from("projects")
    .update({
      title: title.trim(),
      slug,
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
