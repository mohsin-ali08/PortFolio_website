"use server";

import { revalidatePath } from "next/cache";

import { createAdminClient } from "@/lib/supabase/admin";

export type AchievementFormState = {
  error?: string;
};

export async function createAchievement(
  _prevState: AchievementFormState,
  formData: FormData
): Promise<AchievementFormState> {
  const title = formData.get("title");
  if (!title || typeof title !== "string" || !title.trim()) {
    return { error: "Title is required." };
  }

  const supabase = createAdminClient();
  const { error } = await supabase.from("achievements").insert({
    title: title.trim(),
    description: String(formData.get("description") ?? "").trim() || null,
    date: String(formData.get("date") ?? "").trim() || "",
  });

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/about");
  revalidatePath("/admin/achievements");
  return {};
}

export async function updateAchievement(
  id: string,
  _prevState: AchievementFormState,
  formData: FormData
): Promise<AchievementFormState> {
  const title = formData.get("title");
  if (!title || typeof title !== "string" || !title.trim()) {
    return { error: "Title is required." };
  }

  const supabase = createAdminClient();
  const { error } = await supabase
    .from("achievements")
    .update({
      title: title.trim(),
      description: String(formData.get("description") ?? "").trim() || null,
      date: String(formData.get("date") ?? "").trim() || "",
    })
    .eq("id", id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/about");
  revalidatePath("/admin/achievements");
  return {};
}

export async function deleteAchievement(
  id: string
): Promise<AchievementFormState> {
  const supabase = createAdminClient();
  const { error } = await supabase.from("achievements").delete().eq("id", id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/about");
  revalidatePath("/admin/achievements");
  return {};
}
