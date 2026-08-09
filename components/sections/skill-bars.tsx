"use client";

import { motion } from "motion/react";

export interface Skill {
  name: string;
  level: number;
}

export const defaultSkills: Skill[] = [
  { name: "HTML & CSS", level: 95 },
  { name: "Tailwind CSS", level: 90 },
  { name: "React.js", level: 88 },
  { name: "JavaScript / TypeScript", level: 85 },
  { name: "Next.js", level: 82 },
  { name: "UI / UX Design", level: 75 },
];

export function SkillBars({ skills = defaultSkills }: { skills?: Skill[] }) {
  return (
    <ul className="card-surface mt-10 space-y-6 p-6 sm:p-8">
      {skills.map((skill) => (
        <li key={skill.name}>
          <div className="mb-2 flex items-center justify-between gap-4">
            <h5 className="min-w-0 flex-1 break-words text-sm font-medium">
              {skill.name}
            </h5>
            <data
              className="shrink-0 text-sm font-medium text-primary"
              value={skill.level}
            >
              {skill.level}%
            </data>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-border/40">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${skill.level}%` }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="bg-gold-gradient h-full rounded-full"
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
