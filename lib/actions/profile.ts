"use server";

import { revalidatePath } from "next/cache";

import { createAdminClient } from "@/lib/supabase/admin";
import { isAdminUser } from "@/lib/actions/auth";

export type ProfileFormState = {
  error?: string;
};

function parseTags(value: FormDataEntryValue | null): string[] {
  if (!value || typeof value !== "string") return [];
  return value
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);
}

export async function updateProfile(
  _prevState: ProfileFormState,
  formData: FormData
): Promise<ProfileFormState> {
  if (!(await isAdminUser())) {
    return { error: "Unauthorized" };
  }

  const name = formData.get("name");
  if (!name || typeof name !== "string" || !name.trim()) {
    return { error: "Name is required." };
  }

  const payload = {
    name: name.trim(),
    avatar_url: String(formData.get("avatar_url") ?? "").trim() || null,
    tagline: String(formData.get("tagline") ?? "").trim() || null,
    bio: String(formData.get("bio") ?? "").trim() || null,
    location: String(formData.get("location") ?? "").trim() || null,
    email: String(formData.get("email") ?? "").trim() || null,
    phone: String(formData.get("phone") ?? "").trim() || null,
    github_url: String(formData.get("github_url") ?? "").trim() || null,
    linkedin_url: String(formData.get("linkedin_url") ?? "").trim() || null,
    resume_url: String(formData.get("resume_url") ?? "").trim() || null,
    skills: parseTags(formData.get("skills")),
  };

  const supabase = createAdminClient();

  const { data: existing } = await supabase
    .from("profile")
    .select("id")
    .limit(1)
    .maybeSingle();

  const { error } = existing
    ? await supabase.from("profile").update(payload).eq("id", existing.id)
    : await supabase.from("profile").insert(payload);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/");
  revalidatePath("/about");
  revalidatePath("/contact");
  revalidatePath("/admin/profile");
  return {};
}
