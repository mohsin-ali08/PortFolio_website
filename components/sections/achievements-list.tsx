"use client";

import { Badge } from "@/components/ui/badge";
import { FadeIn } from "@/components/fade-in";
import type { Achievement } from "@/lib/types";

export function AchievementsList({
  achievements,
}: {
  achievements: Achievement[];
}) {
  return (
    <div className="relative mt-10 space-y-8">
      <div className="absolute bottom-0 left-[0.375rem] top-0 w-px bg-border" />
      {achievements.map((item, index) => (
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
              {item.description && (
                <p className="mt-2 break-words text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              )}
            </div>
          </div>
        </FadeIn>
      ))}
    </div>
  );
}
