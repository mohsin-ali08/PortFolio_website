"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Save } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  createCertification,
  updateCertification,
} from "@/lib/actions/certifications";
import type { Certification } from "@/lib/types";

interface CertificationFormProps {
  certification?: Certification | null;
}

export function CertificationForm({
  certification,
}: CertificationFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [title, setTitle] = useState(certification?.title ?? "");
  const [issuer, setIssuer] = useState(certification?.issuer ?? "");
  const [date, setDate] = useState(certification?.date ?? "");
  const [credentialUrl, setCredentialUrl] = useState(
    certification?.credential_url ?? ""
  );

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    startTransition(async () => {
      const formData = new FormData(event.currentTarget);

      const result = certification
        ? await updateCertification(certification.id, {}, formData)
        : await createCertification({}, formData);

      if (result.error) {
        toast.error(result.error);
        return;
      }

      toast.success(
        certification
          ? "Certification updated successfully"
          : "Certification added successfully"
      );
      router.push("/admin/certifications");
      router.refresh();
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2 sm:col-span-2">
          <Label
            htmlFor="title"
            className="after:ml-0.5 after:text-destructive after:content-['*']"
          >
            Title
          </Label>
          <Input
            id="title"
            name="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Advanced React Certification"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="issuer">Issuer</Label>
          <Input
            id="issuer"
            name="issuer"
            value={issuer}
            onChange={(e) => setIssuer(e.target.value)}
            placeholder="e.g. Coursera"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="date">Date</Label>
          <Input
            id="date"
            name="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            placeholder="e.g. 2023 or Sep 2024"
          />
        </div>

        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="credential_url">Credential URL</Label>
          <Input
            id="credential_url"
            name="credential_url"
            value={credentialUrl}
            onChange={(e) => setCredentialUrl(e.target.value)}
            placeholder="https://www.credential.net/verify/…"
          />
        </div>
      </div>

      <Button type="submit" disabled={isPending}>
        {isPending ? (
          <>
            <Loader2 className="size-4 animate-spin" />
            Saving…
          </>
        ) : (
          <>
            <Save />
            {certification ? "Update Certification" : "Add Certification"}
          </>
        )}
      </Button>
    </form>
  );
}
