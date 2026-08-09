import { redirect } from "next/navigation";

import { createClient } from "@/lib/supabase/server";
import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { AdminMobileNav } from "@/components/admin/admin-mobile-nav";

export default async function AdminProtectedLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/admin/login");
  }

  const email = user.email ?? "";

  return (
    <div className="admin-theme min-h-screen overflow-x-clip">
      <AdminMobileNav email={email} />
      <div className="flex">
        <div className="sticky top-14 z-30 hidden h-[calc(100vh-3.5rem)] shrink-0 md:block lg:top-0 lg:h-screen">
          <AdminSidebar email={email} />
        </div>
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}
