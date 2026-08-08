import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { createClient } from "@/lib/supabase/server";
import { AchievementForm } from "@/components/admin/achievement-form";
import { PageHeader } from "@/components/page-header";

export const metadata = {
  title: "Edit Achievement — Admin",
};

export default async function EditAchievementPage({
  params,
}: {
  params: { id: string };
}) {
  const supabase = await createClient();

  const { data: achievement } = await supabase
    .from("achievements")
    .select("*")
    .eq("id", params.id)
    .maybeSingle();

  if (!achievement) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <Link
        href="/admin/achievements"
        className="mb-6 inline-flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Back to achievements
      </Link>
      <PageHeader
        title="Edit Achievement"
        description="Update this achievement entry."
      />
      <div className="mt-8 rounded-xl border bg-card p-6 sm:p-8">
        <AchievementForm achievement={achievement} />
      </div>
    </div>
  );
}
