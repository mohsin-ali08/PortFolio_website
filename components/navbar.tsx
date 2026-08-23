"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FolderKanban, Home, Mail, User, type LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/theme-toggle";

interface NavLink {
  label: string;
  href: string;
  icon: LucideIcon;
}

const navLinks: NavLink[] = [
  { label: "Home", href: "/", icon: Home },
  { label: "Projects", href: "/projects", icon: FolderKanban },
  { label: "About", href: "/about", icon: User },
  { label: "Contact", href: "/contact", icon: Mail },
];

function useIsActive() {
  const pathname = usePathname();
  return (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);
}

/**
 * Desktop navigation — a glassy bar pinned to the top of the main content
 * card (vCard style). Meant to be rendered as the first child of a
 * `card-surface relative` container so it aligns with the card's top corners.
 */
export function DesktopNav() {
  const isActive = useIsActive();

  return (
    <nav
      aria-label="Main navigation"
      className="absolute right-0 top-0 z-30 hidden items-center gap-1 rounded-bl-[20px] rounded-tr-[20px] border-b border-l border-border/60 bg-background/80 px-5 py-4 shadow-lg shadow-black/10 backdrop-blur-md md:flex"
    >
      {navLinks.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={cn(
            "rounded-full px-4 py-2 text-sm font-medium transition-colors",
            isActive(link.href)
              ? "text-primary"
              : "text-muted-foreground hover:text-primary"
          )}
        >
          {link.label}
        </Link>
      ))}
      <div className="ml-1 flex items-center border-l border-border/60 pl-2">
        <ThemeToggle />
      </div>
    </nav>
  );
}

/**
 * Mobile navigation — a fixed bottom tab bar (vCard style). Rendered at the
 * layout root so it stays pinned to the viewport.
 */
export function MobileNav() {
  const isActive = useIsActive();

  return (
    <nav
      aria-label="Main navigation"
      className="fixed inset-x-0 bottom-0 z-50 md:hidden"
    >
      <div className="mx-auto mb-4 flex w-[calc(100%-2rem)] max-w-sm items-center justify-around gap-1 rounded-2xl border border-border/60 bg-background/80 px-2 py-2 shadow-2xl shadow-black/30 backdrop-blur-md">
        {navLinks.map((link) => {
          const active = isActive(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex flex-1 flex-col items-center gap-1 rounded-xl px-2 py-1.5 text-[11px] font-medium transition-colors",
                active
                  ? "text-primary"
                  : "text-muted-foreground hover:text-primary"
              )}
            >
              <link.icon
                className={cn(
                  "size-5",
                  active ? "text-primary" : "text-muted-foreground"
                )}
              />
              {link.label}
            </Link>
          );
        })}
        <ThemeToggle />
      </div>
    </nav>
  );
}
