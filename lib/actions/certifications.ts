"use server";

import { revalidatePath } from "next/cache";

import { createAdminClient } from "@/lib/supabase/admin";
import { isAdminUser } from "@/lib/actions/auth";

export type CertificationFormState = {
  error?: string;
};

export async function createCertification(
  _prevState: CertificationFormState,
  formData: FormData
): Promise<CertificationFormState> {
  if (!(await isAdminUser())) {
    return { error: "Unauthorized" };
  }

  const title = formData.get("title");
  if (!title || typeof title !== "string" || !title.trim()) {
    return { error: "Title is required." };
  }

  const supabase = createAdminClient();
  const { error } = await supabase.from("certifications").insert({
    title: title.trim(),
    issuer: String(formData.get("issuer") ?? "").trim() || null,
    date: String(formData.get("date") ?? "").trim() || "",
    credential_url: String(formData.get("credential_url") ?? "").trim() || null,
  });

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/about");
  revalidatePath("/admin/certifications");
  return {};
}

export async function updateCertification(
  id: string,
  _prevState: CertificationFormState,
  formData: FormData
): Promise<CertificationFormState> {
  if (!(await isAdminUser())) {
    return { error: "Unauthorized" };
  }

  const title = formData.get("title");
  if (!title || typeof title !== "string" || !title.trim()) {
    return { error: "Title is required." };
  }

  const supabase = createAdminClient();
  const { error } = await supabase
    .from("certifications")
    .update({
      title: title.trim(),
      issuer: String(formData.get("issuer") ?? "").trim() || null,
      date: String(formData.get("date") ?? "").trim() || "",
      credential_url: String(formData.get("credential_url") ?? "").trim() || null,
    })
    .eq("id", id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/about");
  revalidatePath("/admin/certifications");
  return {};
}

export async function deleteCertification(
  id: string
): Promise<CertificationFormState> {
  if (!(await isAdminUser())) {
    return { error: "Unauthorized" };
  }

  const supabase = createAdminClient();
  const { error } = await supabase
    .from("certifications")
    .delete()
    .eq("id", id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/about");
  revalidatePath("/admin/certifications");
  return {};
}
