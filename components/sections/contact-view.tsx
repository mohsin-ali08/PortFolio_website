"use client";

import type { ComponentType } from "react";
import { Mail, MapPin, Phone } from "lucide-react";

import { FadeIn } from "@/components/fade-in";
import { EmptyState } from "@/components/empty-state";
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";
import type { Profile } from "@/lib/types";

type IconType = ComponentType<{ className?: string }>;

interface ContactItem {
  label: string;
  value: string;
  href: string;
  icon: IconType;
  external?: boolean;
}

export function ContactView({ profile }: { profile: Profile | null }) {
  const items: ContactItem[] = [];

  if (profile?.email) {
    items.push({
      label: "Email",
      value: profile.email,
      href: `mailto:${profile.email}`,
      icon: Mail,
    });
  }
  if (profile?.phone) {
    items.push({
      label: "Phone",
      value: profile.phone,
      href: `tel:${profile.phone.replace(/[^+\d]/g, "")}`,
      icon: Phone,
    });
  }
  if (profile?.github_url) {
    items.push({
      label: "GitHub",
      value: profile.github_url,
      href: profile.github_url,
      icon: GithubIcon,
      external: true,
    });
  }
  if (profile?.linkedin_url) {
    items.push({
      label: "LinkedIn",
      value: profile.linkedin_url,
      href: profile.linkedin_url,
      icon: LinkedinIcon,
      external: true,
    });
  }

  if (!profile || items.length === 0) {
    return (
      <EmptyState
        title="No contact info yet"
        description="Add contact details to the profile table to see them here."
      />
    );
  }

  return (
    <div className="space-y-6">
      {profile.location && (
        <FadeIn>
          <p className="inline-flex items-center gap-1.5 break-words text-sm text-muted-foreground">
            <MapPin className="size-4 shrink-0" />
            {profile.location}
          </p>
        </FadeIn>
      )}

      <div className="grid grid-cols-1 gap-4 py-6 md:grid-cols-2">
        {items.map((item, index) => (
          <FadeIn key={item.label} delay={(index % 2) * 0.08}>
            <a
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noopener noreferrer" : undefined}
              className="card-surface card-surface-hover group flex h-full flex-col rounded-2xl p-5 text-left shadow-sm transition-all"
            >
              <div className="flex items-center gap-3">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <item.icon className="size-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
                    {item.label}
                  </p>
                </div>
              </div>
              <p className="mt-3 break-words text-sm font-medium text-foreground">
                {item.value}
              </p>
            </a>
          </FadeIn>
        ))}
      </div>
    </div>
  );
}
