import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { CertificationForm } from "@/components/admin/certification-form";
import { PageHeader } from "@/components/page-header";

export const metadata = {
  title: "New Certification — Admin",
};

export default function NewCertificationPage() {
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
        title="Add New Certification"
        description="Create a new certification entry."
      />
      <div className="mt-8 rounded-xl border bg-card p-6 sm:p-8">
        <CertificationForm />
      </div>
    </div>
  );
}
