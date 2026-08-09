import Link from "next/link";
import { Plus } from "lucide-react";

import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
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
  title: "Achievements — Admin",
};

export default async function AdminAchievementsPage() {
  const supabase = await createClient();

  const { data } = await supabase
    .from("achievements")
    .select("*")
    .order("created_at", { ascending: false });

  const achievements = data ?? [];

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <PageHeader
          title="Achievements"
          description="Manage the achievements shown on your about page."
        />
        <Button asChild>
          <Link href="/admin/achievements/new">
            <Plus />
            Add New
          </Link>
        </Button>
      </div>

      <div className="mt-8">
        {achievements.length === 0 ? (
          <div className="rounded-xl border bg-card">
            <EmptyState
              title="No achievements yet"
              description="Add your first achievement to get started."
            />
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl border bg-card">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Title</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead className="w-28 text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {achievements.map((achievement) => (
                  <TableRow key={achievement.id}>
                    <TableCell className="max-w-[24rem]">
                      <div className="font-medium">{achievement.title}</div>
                      {achievement.description && (
                        <div className="truncate text-xs text-muted-foreground">
                          {achievement.description}
                        </div>
                      )}
                    </TableCell>
                    <TableCell className="whitespace-nowrap text-sm text-muted-foreground">
                      {achievement.date || "—"}
                    </TableCell>
                    <TableCell className="text-right">
                      <AdminRowActions
                        editHref={`/admin/achievements/${achievement.id}/edit`}
                        deleteKind="achievement"
                        id={achievement.id}
                        itemName="Achievement"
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
