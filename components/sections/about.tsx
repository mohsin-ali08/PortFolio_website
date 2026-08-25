"use client";

import { motion } from "motion/react";
import {
  Code2,
  Database,
  Layers3,
  Server,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

import { FadeIn } from "@/components/fade-in";
import { SectionHeading } from "@/components/section-heading";
import { EmptyState } from "@/components/empty-state";

const serviceCards = [
  {
    title: "Frontend Development",
    description: "Building polished, responsive interfaces with React and Next.js.",
    icon: Code2,
  },
  {
    title: "Backend Development",
    description: "Designing reliable APIs and business logic with Node.js and modern tooling.",
    icon: Server,
  },
  // {
  //   title: "Database Design",
  //   description: "Modeling efficient data structures with Supabase, SQL, and MySQL.",
  //   icon: Database,
  // },
  // {
  //   title: "Product UX",
  //   description: "Turning ideas into clean, user-focused experiences that feel intuitive and fast.",
  //   icon: Layers3,
  // },
] satisfies Array<{
  title: string;
  description: string;
  icon: LucideIcon;
}>;

export function AboutPreview({ bio, tagline }: { bio: string | null; tagline?: string | null }) {
  const aboutText =
    bio && bio.trim().length > 0
      ? "I’m a full-stack developer focused on building clean, scalable digital experiences with React, Next.js, and Node.js. I enjoy turning product ideas into reliable interfaces, efficient APIs, and data-driven features that feel smooth for users and practical for teams."
      : "I’m a full-stack developer focused on building clean, scalable digital experiences with React, Next.js, and Node.js. I enjoy turning product ideas into reliable interfaces, efficient APIs, and data-driven features that feel smooth for users and practical for teams.";

  return (
    <section className="scroll-mt-24 ">
      <FadeIn>
        <SectionHeading eyebrow="About" title="About Me" />
      </FadeIn>

      <FadeIn delay={0.1}>
        {tagline && (
          <p className="mt-4 break-words text-xl font-medium text-muted-foreground">
            {tagline}
          </p>
        )}
        <p className="mt-4 text-justify max-w-3xl break-words text-lg leading-relaxed text-muted-foreground">
          {aboutText}
        </p>
      </FadeIn>
    </section>
  );
}

export function WhatImDoing() {
  return (
    <section className="scroll-mt-24 py-6">
      <FadeIn>
        <SectionHeading eyebrow="Focus" title="What I'm Doing" />
      </FadeIn>

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        {serviceCards.map(({ title, description, icon: Icon }, index) => (
          <motion.article
            key={title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, ease: "easeOut", delay: index * 0.06 }}
            whileHover={{ y: -4 }}
            className="card-surface card-surface-hover group flex h-full flex-col rounded-2xl p-5 shadow-sm"
          >
            <div className="flex items-start gap-3">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20 transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <Icon className="size-4" />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-base font-medium text-foreground">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {description}
                </p>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
