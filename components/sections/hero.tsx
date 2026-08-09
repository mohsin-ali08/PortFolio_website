"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Download } from "lucide-react";

import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/empty-state";
import type { Profile } from "@/lib/types";

export function Hero({ profile }: { profile: Profile | null }) {
  if (!profile) {
    return (
      <section className="flex min-h-[80svh] items-center">
        <EmptyState
          title="No profile yet"
          description="Add a row to the profile table to see your hero section."
        />
      </section>
    );
  }

  return (
    <section className="relative flex items-center">
      <div className="pointer-events-none absolute -right-10 -top-10 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative"
      >
        <p className="text-sm font-medium uppercase tracking-widest text-primary">
          Hi, I&apos;m
        </p>
        <h1 className="mt-3 break-words text-display">{profile.name}</h1>
        <p className="mt-4 break-words text-xl font-medium text-muted-foreground">
          {profile.tagline}
        </p>
        <p className="mt-6 max-w-2xl break-words text-muted-foreground">
          {profile.bio}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg" variant="gold">
            <Link href="/projects">
              View Projects
              <ArrowRight />
            </Link>
          </Button>
          {profile.resume_url && (
            <Button
              asChild
              size="lg"
              variant="outline"
            >
              <a
                href={profile.resume_url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Download />
                Download Resume
              </a>
            </Button>
          )}
        </div>
      </motion.div>
    </section>
  );
}
