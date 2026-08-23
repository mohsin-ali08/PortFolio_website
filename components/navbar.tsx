"use client";

import Link from "next/link";
import Image from "next/image";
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

export function Navbar() {
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      {/* Desktop pill nav */}
      <header className="sticky top-0 z-50 hidden w-full md:block">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 xl:max-w-7xl">
          <nav className="mb-3 mt-3 rounded-2xl border border-border/60 bg-background/80 px-4 shadow-lg shadow-black/20 backdrop-blur-md sm:px-5">
            <div className="flex h-14 items-center justify-between">
              <Link
                href="/"
                aria-label="Mohsin Ali — Home"
                className="flex shrink-0 items-center"
              >
                <Image
                  src="/icon.svg"
                  alt="Mohsin Ali"
                  width={36}
                  height={36}
                  className="h-9 w-9"
                />
              </Link>


              <div className="flex items-center gap-1">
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
                <div className="ml-2 flex items-center border-l border-border/60 pl-2">
                  <ThemeToggle />
                </div>
              </div>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile bottom tab bar (vCard style) */}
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
    </>
  );
}
