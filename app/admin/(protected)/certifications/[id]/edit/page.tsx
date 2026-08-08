import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { createClient } from "@/lib/supabase/server";
import { CertificationForm } from "@/components/admin/certification-form";
import { PageHeader } from "@/components/page-header";

export const metadata = {
  title: "Edit Certification — Admin",
};

export default async function EditCertificationPage({
  params,
}: {
  params: { id: string };
}) {
  const supabase = await createClient();

  const { data: certification } = await supabase
    .from("certifications")
    .select("*")
    .eq("id", params.id)
    .maybeSingle();

  if (!certification) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <Link
        href="/admin/certifications"
        className="mb-6 inline-flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Back to certifications
      </Link>
      <PageHeader
        title="Edit Certification"
        description="Update this certification entry."
      />
      <div className="mt-8 rounded-xl border bg-card p-6 sm:p-8">
        <CertificationForm certification={certification} />
      </div>
    </div>
  );
}
