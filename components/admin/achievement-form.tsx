"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Save } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  createAchievement,
  updateAchievement,
} from "@/lib/actions/achievements";
import type { Achievement } from "@/lib/types";

interface AchievementFormProps {
  achievement?: Achievement | null;
}

export function AchievementForm({ achievement }: AchievementFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [title, setTitle] = useState(achievement?.title ?? "");
  const [description, setDescription] = useState(
    achievement?.description ?? ""
  );
  const [date, setDate] = useState(achievement?.date ?? "");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    startTransition(async () => {
      const formData = new FormData(event.currentTarget);

      const result = achievement
        ? await updateAchievement(achievement.id, {}, formData)
        : await createAchievement({}, formData);

      if (result.error) {
        toast.error(result.error);
        return;
      }

      toast.success(
        achievement
          ? "Achievement updated successfully"
          : "Achievement added successfully"
      );
      router.push("/admin/achievements");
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
            placeholder="e.g. Winner, National Hackathon"
            required
          />
        </div>

        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            name="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="What was this achievement about?"
            rows={4}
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
            {achievement ? "Update Achievement" : "Add Achievement"}
          </>
        )}
      </Button>
    </form>
  );
}
