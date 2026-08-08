import { createClient } from "@/lib/supabase/server";
import { ProfileForm } from "@/components/admin/profile-form";
import { PageHeader } from "@/components/page-header";

export const metadata = {
  title: "Profile — Admin",
};

export default async function AdminProfilePage() {
  const supabase = await createClient();

  const { data: profile } = await supabase
    .from("profile")
    .select("*")
    .limit(1)
    .maybeSingle();

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <PageHeader
        title="Profile"
        description="Update your personal details, bio, and skills."
      />
      <div className="mt-8 rounded-xl border bg-card p-6 sm:p-8">
        <ProfileForm profile={profile} />
      </div>
    </div>
  );
}
