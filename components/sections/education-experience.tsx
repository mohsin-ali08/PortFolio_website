"use client";

import type { ReactNode } from "react";
import { BookOpen, Briefcase } from "lucide-react";

export interface TimelineItem {
  title: string;
  period: string;
  description: string;
}

export const defaultEducation: TimelineItem[] = [
  {
    title: "BSc in Computer Science",
    period: "2018 — 2022",
    description:
      "Graduated with a focus on software engineering, algorithms, and web technologies.",
  },
  {
    title: "Web Development Bootcamp",
    period: "2021",
    description:
      "Intensive training covering modern JavaScript, React, and responsive design.",
  },
];

export const defaultExperience: TimelineItem[] = [
  {
    title: "Frontend Developer",
    period: "2023 — Present",
    description:
      "Building responsive, accessible interfaces with React, Next.js, and Tailwind CSS.",
  },
  {
    title: "Web Designer",
    period: "2021 — 2023",
    description:
      "Designed and shipped marketing sites, dashboards, and interactive prototypes.",
  },
];

interface TimelineBlockProps {
  icon: ReactNode;
  heading: string;
  items: TimelineItem[];
}

function TimelineBlock({ icon, heading, items }: TimelineBlockProps) {
  return (
    <div>
      <div className="flex items-center gap-3">
        <span className="flex size-10 items-center justify-center rounded-lg border border-border/70 bg-background/40 text-primary">
          {icon}
        </span>
        <h3 className="break-words text-lg font-semibold">{heading}</h3>
      </div>

      <div className="relative mt-6 space-y-8">
        <div className="absolute bottom-0 left-[0.375rem] top-0 w-px bg-border" />
        {items.map((item) => (
          <div key={item.title} className="relative flex gap-4">
            <span className="bg-gold-gradient relative mt-1.5 flex size-3 shrink-0 items-center justify-center rounded-full ring-4 ring-background" />
            <div className="min-w-0 flex-1">
              <h4 className="break-words text-base font-medium">{item.title}</h4>
              <span className="mt-0.5 block break-words text-sm font-medium text-primary/70">
                {item.period}
              </span>
              <p className="mt-2 break-words text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

interface EducationExperienceProps {
  education?: TimelineItem[];
  experience?: TimelineItem[];
}

export function EducationExperience({
  education = defaultEducation,
  experience = defaultExperience,
}: EducationExperienceProps) {
  return (
    <div className="mt-10 grid gap-10 lg:grid-cols-2">
      <TimelineBlock
        icon={<BookOpen className="size-5" />}
        heading="Education"
        items={education}
      />
      <TimelineBlock
        icon={<Briefcase className="size-5" />}
        heading="Experience"
        items={experience}
      />
    </div>
  );
}
