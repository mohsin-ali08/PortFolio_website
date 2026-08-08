import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { AchievementForm } from "@/components/admin/achievement-form";
import { PageHeader } from "@/components/page-header";

export const metadata = {
  title: "New Achievement — Admin",
};

export default function NewAchievementPage() {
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
        title="Add New Achievement"
        description="Create a new achievement entry."
      />
      <div className="mt-8 rounded-xl border bg-card p-6 sm:p-8">
        <AchievementForm />
      </div>
    </div>
  );
}
