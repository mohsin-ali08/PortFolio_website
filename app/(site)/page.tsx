import type { Metadata } from "next";

import { createClient } from "@/lib/supabase/server";
import { Hero } from "@/components/sections/hero";
import { TechStack } from "@/components/sections/tech-stack";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { AboutPreview, WhatImDoing } from "@/components/sections/about";
import { ContactPreview } from "@/components/sections/contact";

export const metadata: Metadata = {
  description:
    "Frontend developer specializing in modern web development with React, Next.js, and TypeScript.",
  openGraph: {
    title: "Mohsin Ali..",
    description:
      "Frontend developer specializing in modern web development with React, Next.js, and TypeScript.",
  },
};

export default async function Home() {
  const supabase = await createClient();

  const [{ data: profile }, { data: featuredProjects }] = await Promise.all([
    supabase.from("profile").select("*").maybeSingle(),
    supabase
      .from("projects")
      .select("*")
      .eq("featured", true)
      .order("sort_order"),
  ]);

  return (
    <>
      <AboutPreview bio={profile?.bio} tagline={profile?.tagline} />
      <Hero profile={profile} />
      <WhatImDoing />
      <TechStack skills={profile?.skills ?? []} />
      <FeaturedProjects projects={featuredProjects ?? []} />
      <ContactPreview
        email={profile?.email}
        githubUrl={profile?.github_url}
        linkedinUrl={profile?.linkedin_url}
      />
    </>
  );
}
