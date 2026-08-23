"use client";

import { motion } from "motion/react";
import {
  Atom,
  Boxes,
  Braces,
  Code2,
  Component,
  Database,
  FileText,
  Flame,
  Frame,
  Globe,
  Layers,
  LayoutGrid,
  Palette,
  Wind,
  type LucideIcon,
} from "lucide-react";

import { FadeIn } from "@/components/fade-in";
import { EmptyState } from "@/components/empty-state";

const skillIcons: Record<string, LucideIcon> = {
  HTML: Globe,
  CSS: Palette,
  JavaScript: Braces,
  "React.js": Atom,
  "Next.js": Boxes,
  "Tailwind CSS": Wind,
  Bootstrap: LayoutGrid,
  "Ant Design": Component,
  "Material UI": Layers,
  Shadcn: Frame,
  Firebase: Flame,
  MongoDB: Database,
  "Sanity CMS": FileText,
};

function getIcon(skill: string) {
  return skillIcons[skill] ?? Code2;
}

export function TechStack({ skills }: { skills: string[] }) {
  if (skills.length === 0) {
    return (
      <EmptyState
        title="No skills yet"
        description="Add skills to the profile table to see your tech stack."
      />
    );
  }

  return (
    <FadeIn>
      <div className="flex flex-wrap justify-center gap-3 py-6">
        {skills.map((skill) => {
          const Icon = getIcon(skill);
          return (
            <motion.div
              key={skill}
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
              className="flex max-w-full min-w-0 items-center gap-2 break-words rounded-full border border-border/70 bg-card/60 px-4 py-2 text-sm font-medium shadow-sm transition-colors hover:border-primary/40"
            >
              <Icon className="size-4 text-primary" />
              {skill}
            </motion.div>
          );
        })}
      </div>
    </FadeIn>
  );
}
