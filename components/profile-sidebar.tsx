"use client";

import { useState, type ComponentType } from "react";
import { ChevronDown, Mail, MapPin, Phone } from "lucide-react";

import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";
import { cn } from "@/lib/utils";
import type { Profile } from "@/lib/types";

type IconType = ComponentType<{ className?: string }>;

interface ContactItem {
  label: string;
  value: string;
  href: string;
  icon: IconType;
}

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function ProfileSidebar({ profile }: { profile: Profile | null }) {
  const [open, setOpen] = useState(false);

  const name = profile?.name ?? "Mohsin Ali";
  const tagline = profile?.tagline ?? "Frontend Developer";

  const contacts: ContactItem[] = [];
  if (profile?.email) {
    contacts.push({
      label: "Email",
      value: profile.email,
      href: `mailto:${profile.email}`,
      icon: Mail,
    });
  }
  if (profile?.phone) {
    contacts.push({
      label: "Phone",
      value: profile.phone,
      href: `tel:${profile.phone.replace(/[^+\d]/g, "")}`,
      icon: Phone,
    });
  }
  if (profile?.location) {
    contacts.push({
      label: "Location",
      value: profile.location,
      href: "#",
      icon: MapPin,
    });
  }

  const socials = (
    [
      { label: "GitHub", href: profile?.github_url, icon: GithubIcon },
      { label: "LinkedIn", href: profile?.linkedin_url, icon: LinkedinIcon },
    ] as { label: string; href: string | null | undefined; icon: IconType }[]
  ).filter(
    (s): s is { label: string; href: string; icon: IconType } => Boolean(s.href)
  );

  const hasDetails = contacts.length > 0 || socials.length > 0;

  return (
    <aside className="card-surface lg:sticky lg:top-24">
      <div className="flex items-center gap-4 p-5">
        <div className="bg-gold-gradient flex size-14 shrink-0 items-center justify-center rounded-full text-lg font-bold text-background shadow-lg shadow-black/30">
          {getInitials(name)}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-lg font-bold">{name}</p>
          <p className="mt-0.5 truncate text-sm font-medium text-primary">
            {tagline}
          </p>
        </div>
        {hasDetails && (
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Hide contact details" : "Show contact details"}
            className="flex size-8 shrink-0 items-center justify-center rounded-full border border-border/70 text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary lg:hidden"
          >
            <ChevronDown
              className={cn(
                "size-4 transition-transform",
                open && "rotate-180"
              )}
            />
          </button>
        )}
      </div>

      <div
        className={cn(
          "border-t border-border/60 px-5 pb-5 pt-4",
          !open && "hidden lg:block"
        )}
      >
        {contacts.length > 0 && (
          <ul className="space-y-3">
            {contacts.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="group flex items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-border/70 bg-background/40 text-primary transition-colors group-hover:border-primary/50">
                    <item.icon className="size-4" />
                  </span>
                  <span className="min-w-0 truncate">{item.value}</span>
                </a>
              </li>
            ))}
          </ul>
        )}

        {socials.length > 0 && (
          <div className="mt-4 flex items-center gap-3">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="flex size-9 items-center justify-center rounded-full border border-border/70 text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
              >
                <social.icon className="size-4" />
              </a>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
}
