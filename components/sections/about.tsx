"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { FadeIn } from "@/components/fade-in";
import { SectionHeading } from "@/components/section-heading";
import { EmptyState } from "@/components/empty-state";

export function AboutPreview({ bio }: { bio: string | null }) {
  return (
    <section className="scroll-mt-24 py-20">
      <FadeIn>
        <SectionHeading eyebrow="About" title="A quick intro" />
      </FadeIn>

      {bio ? (
        <>
          <FadeIn delay={0.1}>
            <p className="mt-6 max-w-3xl break-words text-lg leading-relaxed text-muted-foreground">
              {bio}
            </p>
          </FadeIn>
          <FadeIn delay={0.2}>
            <Link
              href="/about"
              className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-primary transition-colors hover:text-primary/80"
            >
              Learn more about me
              <ArrowRight className="size-4" />
            </Link>
          </FadeIn>
        </>
      ) : (
        <FadeIn>
          <div className="mt-6">
            <EmptyState
              title="No bio yet"
              description="Add a bio to the profile table to see this section."
            />
          </div>
        </FadeIn>
      )}
    </section>
  );
}
