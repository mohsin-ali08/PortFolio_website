"use client";

import { Download, MapPin } from "lucide-react";

import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/fade-in";
import { EmptyState } from "@/components/empty-state";
import type { Profile } from "@/lib/types";

export function AboutProfile({ profile }: { profile: Profile | null }) {
  if (!profile) {
    return (
      <EmptyState
        title="No profile yet"
        description="Add a row to the profile table to see this section."
      />
    );
  }

  return (
    <FadeIn>
      <div className="card-surface max-w-full overflow-hidden p-8 sm:p-10">
        <h2 className="break-words text-2xl font-bold tracking-tight">
          {profile.name}
        </h2>
        {profile.tagline && (
          <p className="mt-1 break-words font-medium text-primary">
            {profile.tagline}
          </p>
        )}
        {profile.location && (
          <p className="mt-3 inline-flex items-center gap-1.5 break-words text-sm text-muted-foreground">
            <MapPin className="size-4 shrink-0" />
            {profile.location}
          </p>
        )}
        {profile.bio && (
          <p className="mt-4 break-words leading-relaxed text-muted-foreground">
            {profile.bio}
          </p>
        )}
        {profile.resume_url && (
          <div className="mt-6">
            <Button asChild>
              <a
                href={profile.resume_url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Download />
                Download Resume
              </a>
            </Button>
          </div>
        )}
      </div>
    </FadeIn>
  );
}
