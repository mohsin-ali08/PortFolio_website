import type { Metadata } from "next";

import { createClient } from "@/lib/supabase/server";
import { PageHeader } from "@/components/page-header";
import { SectionHeading } from "@/components/section-heading";
import { FadeIn } from "@/components/fade-in";
import { EmptyState } from "@/components/empty-state";
import { AboutProfile } from "@/components/sections/about-profile";
import { SkillBars } from "@/components/sections/skill-bars";
import { EducationExperience } from "@/components/sections/education-experience";
import { AchievementsList } from "@/components/sections/achievements-list";
import { CertificationsList } from "@/components/sections/certifications-list";

export async function generateMetadata(): Promise<Metadata> {
  const supabase = await createClient();
  const { data: profile } = await supabase
    .from("profile")
    .select("name, tagline")
    .maybeSingle();

  const name = profile?.name ?? "Mohsin Ali";
  const tagline = profile?.tagline ?? "Frontend Developer";

  return {
    title: "About",
    description: `Learn more about ${name}, ${tagline}, their achievements and certifications.`,
    openGraph: {
      title: `About ${name} — ${tagline}`,
      description: `Learn more about ${name}, their achievements and certifications.`,
    },
  };
}

export default async function AboutPage() {
  const supabase = await createClient();

  const [{ data: profile }, { data: achievements }, { data: certifications }] =
    await Promise.all([
      supabase.from("profile").select("*").maybeSingle(),
      supabase
        .from("achievements")
        .select("*")
        .order("created_at", { ascending: false }),
      supabase
        .from("certifications")
        .select("*")
        .order("created_at", { ascending: false }),
    ]);

  return (
    <div>
      <FadeIn>
        <PageHeader
          eyebrow="About"
          title="About me"
          description="A quick look at who I am, what I've accomplished, and what I'm learning."
        />
      </FadeIn>

      <div className="mt-10">
        <AboutProfile profile={profile} />
      </div>

      <section className="mt-16">
        <FadeIn>
          <SectionHeading eyebrow="Proficiency" title="My skills" />
        </FadeIn>
        <SkillBars />
      </section>

      <section className="mt-16">
        <FadeIn>
          <SectionHeading eyebrow="Journey" title="Education & Experience" />
        </FadeIn>
        <EducationExperience />
      </section>

      <section className="mt-16">
        <FadeIn>
          <SectionHeading eyebrow="Milestones" title="Achievements" />
        </FadeIn>
        {achievements && achievements.length > 0 ? (
          <AchievementsList achievements={achievements} />
        ) : (
          <FadeIn>
            <div className="mt-10">
              <EmptyState
                title="No achievements yet"
                description="Add achievements to your database to see them here."
              />
            </div>
          </FadeIn>
        )}
      </section>

      <section className="mt-16">
        <FadeIn>
          <SectionHeading eyebrow="Learning" title="Certifications" />
        </FadeIn>
        {certifications && certifications.length > 0 ? (
          <CertificationsList certifications={certifications} />
        ) : (
          <FadeIn>
            <div className="mt-10">
              <EmptyState
                title="No certifications yet"
                description="Add certifications to your database to see them here."
              />
            </div>
          </FadeIn>
        )}
      </section>
    </div>
  );
}
