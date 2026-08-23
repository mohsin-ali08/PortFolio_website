import type { Metadata } from "next";

import { createClient } from "@/lib/supabase/server";
import { PageHeader } from "@/components/page-header";
import { FadeIn } from "@/components/fade-in";
import { ContactView } from "@/components/sections/contact-view";

export async function generateMetadata(): Promise<Metadata> {
  const supabase = await createClient();
  const { data: profile } = await supabase
    .from("profile")
    .select("name, tagline")
    .maybeSingle();

  const name = profile?.name ?? "Mohsin Ali";

  return {
    title: "Contact",
    description: `Get in touch with ${name} — for work, collaborations, or a friendly hello.`,
    openGraph: {
      title: `Contact ${name}`,
      description: `Get in touch with ${name} — for work, collaborations, or a friendly hello.`,
    },
  };
}

export default async function ContactPage() {
  const supabase = await createClient();

  const { data: profile } = await supabase
    .from("profile")
    .select("*")
    .maybeSingle();

  return (
    <div >
      <FadeIn>
        <PageHeader
          eyebrow="Contact"
          title="Get in touch"
          description="Have a question or want to work together? Reach out through any of the channels below."
        />
      </FadeIn>

      <div className="mt-10 ">
        <ContactView profile={profile} />
      </div>
    </div>
  );
}
