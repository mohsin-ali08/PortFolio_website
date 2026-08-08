"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Download, Menu, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 xl:max-w-7xl">
        <nav className="mb-3 mt-3 rounded-2xl border border-border/60 bg-background/80 px-4 shadow-lg shadow-black/20 backdrop-blur-md sm:px-5">
          <div className="flex h-14 items-center justify-between">
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="text-lg font-bold tracking-tight"
            >
              Mohsin<span className="text-primary">.</span>
            </Link>

            <div className="hidden items-center gap-1 md:flex">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                    isActive(link.href)
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-primary/5 hover:text-foreground"
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <div className="ml-2 flex items-center gap-2">
                <Button asChild size="sm" variant="gold">
                  <a href="/resume.pdf" download>
                    <Download />
                    Resume
                  </a>
                </Button>
                <ThemeToggle />
              </div>
            </div>

            <div className="flex items-center gap-2 md:hidden">
              <ThemeToggle />
              <Button
                variant="ghost"
                size="icon"
                aria-label="Toggle menu"
                onClick={() => setOpen((v) => !v)}
              >
                {open ? <X /> : <Menu />}
              </Button>
            </div>
          </div>

          <div
            className={cn(
              "overflow-hidden transition-all duration-300 md:hidden",
              open ? "max-h-72" : "max-h-0"
            )}
          >
            <div className="flex flex-col gap-1 pb-4 pt-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                    isActive(link.href)
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-primary/5 hover:text-foreground"
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-2">
                <Button asChild variant="gold" className="w-full">
                  <a href="/resume.pdf" download>
                    <Download />
                    Resume
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
