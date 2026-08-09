import Link from "next/link";
import { ArrowRight, Award, BadgeCheck, FolderGit2, UserRound } from "lucide-react";

import { createClient } from "@/lib/supabase/server";

const sections = [
  {
    title: "Projects",
    description: "Add, edit, and reorder your projects.",
    href: "/admin/projects",
    icon: FolderGit2,
  },
  {
    title: "Achievements",
    description: "Manage achievements shown on the about page.",
    href: "/admin/achievements",
    icon: Award,
  },
  {
    title: "Certifications",
    description: "Manage your certifications and credentials.",
    href: "/admin/certifications",
    icon: BadgeCheck,
  },
  {
    title: "Profile",
    description: "Update your bio, skills, and contact details.",
    href: "/admin/profile",
    icon: UserRound,
  },
];

export default async function AdminDashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h1 className="break-words text-section-title">Welcome back, {user?.email}</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">
        This is your portfolio dashboard. Use the sections below to manage the
        content displayed on your site.
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {sections.map((section) => (
          <Link
            key={section.title}
            href={section.href}
            className="group flex flex-col rounded-xl border bg-card p-6 transition-colors hover:border-primary/40"
          >
            <span className="flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <section.icon className="size-5" />
            </span>
            <h2 className="mt-4 flex items-center gap-1 font-semibold">
              {section.title}
              <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
            </h2>
            <p className="mt-1 flex-1 text-sm text-muted-foreground">
              {section.description}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
