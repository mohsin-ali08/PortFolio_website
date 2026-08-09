"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Award,
  BadgeCheck,
  FolderGit2,
  LayoutDashboard,
  LogOut,
  UserRound,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";

const navItems = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/projects", label: "Projects", icon: FolderGit2 },
  { href: "/admin/achievements", label: "Achievements", icon: Award },
  { href: "/admin/certifications", label: "Certifications", icon: BadgeCheck },
  { href: "/admin/profile", label: "Profile", icon: UserRound },
];

function isActive(pathname: string, href: string) {
  if (href === "/admin") return pathname === "/admin";
  return pathname.startsWith(href);
}

interface AdminSidebarProps {
  email: string;
  full?: boolean;
}

export function AdminSidebar({ email, full = false }: AdminSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  }

  const itemLayout = full
    ? "px-4"
    : "justify-center px-0 lg:justify-start lg:px-4 group-hover:justify-start group-hover:px-4";

  const labelVisibility = full
    ? "inline"
    : "hidden lg:inline group-hover:inline";

  return (
    <aside
      className={cn(
        "group flex h-full shrink-0 flex-col border-r border-border bg-card",
        full
          ? "w-full"
          : "w-16 transition-[width] duration-200 lg:w-64 group-hover:w-64"
      )}
    >
      {!full && (
        <div className="flex h-14 shrink-0 items-center justify-center overflow-hidden border-b border-border lg:justify-start lg:px-4 group-hover:justify-start group-hover:px-4">
          <Link
            href="/admin"
            className="hidden whitespace-nowrap text-lg font-semibold tracking-tight lg:flex group-hover:flex"
          >
            Admin<span className="text-primary">.</span>
          </Link>
        </div>
      )}

      <nav className="min-h-0 flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(pathname, item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-label={item.label}
              title={item.label}
              className={cn(
                "flex items-center gap-3 rounded-full py-2 text-sm transition-colors",
                itemLayout,
                active
                  ? "bg-[#f0f0f0] font-semibold text-primary"
                  : "font-normal text-muted-foreground hover:bg-[#f0f0f0]/60 hover:text-foreground"
              )}
            >
              <Icon className="size-4 shrink-0" />
              <span className={labelVisibility}>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="shrink-0 border-t border-border p-3">
        <div
          className={cn(
            "overflow-hidden",
            full
              ? "px-4 pb-3"
              : "hidden lg:block lg:px-4 lg:pb-3 group-hover:block group-hover:px-4 group-hover:pb-3"
          )}
        >
          <p className="truncate text-xs font-normal text-muted-foreground">
            {email}
          </p>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className={cn(
            "flex w-full items-center gap-3 rounded-full py-2 text-sm font-normal text-destructive transition-colors hover:bg-destructive/10",
            itemLayout
          )}
        >
          <LogOut className="size-4 shrink-0" />
          <span className={labelVisibility}>Logout</span>
        </button>
      </div>
    </aside>
  );
}
