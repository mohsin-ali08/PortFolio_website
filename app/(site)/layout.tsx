import { DesktopNav, MobileNav } from "@/components/navbar";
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
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 pb-28 pt-4 sm:px-6 md:pb-16 lg:flex-row lg:gap-10 lg:px-8 xl:max-w-7xl">
        <div className="w-full lg:w-72 lg:shrink-0">
          <ProfileSidebar profile={profile} />
        </div>
        <main className="card-surface relative mt-6 min-w-0 flex-1 lg:mt-6 ">
          <DesktopNav />
          <div className="p-5 sm:p-6 md:p-8 md:pt-10">{children}</div>
        </main>
      </div>
      <Footer />
      <MobileNav />
    </div>
  );
}
