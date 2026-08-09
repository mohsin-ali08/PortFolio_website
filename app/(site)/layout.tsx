import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ProfileSidebar } from "@/components/profile-sidebar";
import { createClient } from "@/lib/supabase/server";

export default async function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const supabase = await createClient();
  const { data: profile } = await supabase
    .from("profile")
    .select("*")
    .maybeSingle();

  return (
    <div className="site-theme flex min-h-screen flex-col">
      <Navbar />
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 pb-28 pt-6 sm:px-6 md:pb-16 lg:flex-row lg:gap-10 lg:px-8 lg:pt-10 xl:max-w-7xl">
        <div className="w-full lg:w-72 lg:shrink-0">
          <ProfileSidebar profile={profile} />
        </div>
        <main className="mt-10 min-w-0 flex-1 lg:mt-0">{children}</main>
      </div>
      <Footer />
    </div>
  );
}
