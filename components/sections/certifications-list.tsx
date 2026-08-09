"use client";

import { ExternalLink } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { FadeIn } from "@/components/fade-in";
import type { Certification } from "@/lib/types";

export function CertificationsList({
  certifications,
}: {
  certifications: Certification[];
}) {
  return (
    <div className="relative mt-10 space-y-8">
      <div className="absolute bottom-0 left-[0.375rem] top-0 w-px bg-border" />
      {certifications.map((item, index) => (
        <FadeIn key={item.id} delay={(index % 5) * 0.06}>
          <div className="relative flex gap-4">
            <span className="bg-gold-gradient relative mt-1.5 flex size-3 shrink-0 items-center justify-center rounded-full ring-4 ring-background" />
            <div className="card-surface min-w-0 flex-1 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="break-words text-lg font-semibold">
                  {item.title}
                </h3>
                {item.date && <Badge variant="secondary">{item.date}</Badge>}
              </div>
              {item.issuer && (
                <p className="mt-1 break-words text-sm font-medium text-primary">
                  {item.issuer}
                </p>
              )}
              {item.credential_url && (
                <a
                  href={item.credential_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex max-w-full items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  View credential
                  <ExternalLink className="size-4 shrink-0" />
                </a>
              )}
            </div>
          </div>
        </FadeIn>
      ))}
    </div>
  );
}
