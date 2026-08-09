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
  title: "Certifications — Admin",
};

export default async function AdminCertificationsPage() {
  const supabase = await createClient();

  const { data } = await supabase
    .from("certifications")
    .select("*")
    .order("created_at", { ascending: false });

  const certifications = data ?? [];

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <PageHeader
          title="Certifications"
          description="Manage your certifications and credentials."
        />
        <Button asChild>
          <Link href="/admin/certifications/new">
            <Plus />
            Add New
          </Link>
        </Button>
      </div>

      <div className="mt-8">
        {certifications.length === 0 ? (
          <div className="rounded-xl border bg-card">
            <EmptyState
              title="No certifications yet"
              description="Add your first certification to get started."
            />
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl border bg-card">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Title</TableHead>
                  <TableHead>Issuer</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead className="w-28 text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {certifications.map((certification) => (
                  <TableRow key={certification.id}>
                    <TableCell className="max-w-[20rem]">
                      <div className="font-medium">{certification.title}</div>
                      {certification.credential_url && (
                        <div className="truncate text-xs text-muted-foreground">
                          {certification.credential_url}
                        </div>
                      )}
                    </TableCell>
                    <TableCell className="whitespace-nowrap text-sm text-muted-foreground">
                      {certification.issuer || "—"}
                    </TableCell>
                    <TableCell className="whitespace-nowrap text-sm text-muted-foreground">
                      {certification.date || "—"}
                    </TableCell>
                    <TableCell className="text-right">
                      <AdminRowActions
                        editHref={`/admin/certifications/${certification.id}/edit`}
                        deleteKind="certification"
                        id={certification.id}
                        itemName="Certification"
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
