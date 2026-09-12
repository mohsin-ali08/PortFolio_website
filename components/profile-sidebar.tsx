"use client";

import { useState, type ComponentType } from "react";
import Image from "next/image";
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

const FALLBACK = {
  name: "Mohsin Ali",
  tagline: "Frontend Developer",
  email: "mohsinalisurhio08@gmail.com",
  phone: "0313-7473514",
  location: "Karachi, Pakistan",
};

export function ProfileSidebar({ profile }: { profile: Profile | null }) {
  const [open, setOpen] = useState(false);

  const name = (profile?.name ?? FALLBACK.name).toUpperCase();
  const tagline = profile?.tagline ?? FALLBACK.tagline;
  const avatarUrl = profile?.avatar_url ?? "/ProfileImg.jpeg";

  const contacts: ContactItem[] = [
    {
      label: "Email",
      value: profile?.email ?? FALLBACK.email,
      href: `mailto:${profile?.email ?? FALLBACK.email}`,
      icon: Mail,
    },
    {
      label: "Phone",
      value: profile?.phone ?? FALLBACK.phone,
      href: `tel:${(profile?.phone ?? FALLBACK.phone).replace(/[^+\d]/g, "")}`,
      icon: Phone,
    },
    {
      label: "Location",
      value: profile?.location ?? FALLBACK.location,
      href: "#",
      icon: MapPin,
    },
  ];

  const socials = (
    [
      { label: "GitHub", href: profile?.github_url, icon: GithubIcon },
      { label: "LinkedIn", href: profile?.linkedin_url, icon: LinkedinIcon },
    ] as { label: string; href: string | null | undefined; icon: IconType }[]
  ).filter(
    (s): s is { label: string; href: string; icon: IconType } => Boolean(s.href)
  );

  return (
    <aside className="card-surface relative overflow-hidden lg:sticky lg:top-10">
      <div className="flex items-center gap-4 p-5 sm:gap-6 sm:p-6 lg:flex-col lg:gap-5 lg:text-center">
        <figure className="frame-gradient shrink-0 rounded-[20px] p-1 ring-1 ring-border/60 sm:rounded-[30px]">
          <Image
            src={avatarUrl}
            alt={`${name} avatar`}
            width={150}
            height={150}
            className="h-20 w-20 rounded-[16px] object-cover sm:h-[110px] sm:w-[110px] lg:h-[140px] lg:w-[140px] lg:rounded-[24px]"
          />
        </figure>

        <div className="min-w-0 flex-1 lg:flex-none">
          <h1 className="break-words text-lg font-medium tracking-tight text-foreground sm:text-xl lg:text-2xl">
            {name}
          </h1>
          <p className="mt-2 w-fit max-w-full break-words rounded-lg bg-secondary px-3 py-1 text-[11px] font-light uppercase tracking-wider text-foreground lg:mx-auto lg:text-center">
            {tagline}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Hide contact details" : "Show contact details"}
        className="frame-gradient absolute right-0 top-0 z-10 flex items-center gap-1.5 rounded-tr-2xl rounded-bl-2xl border border-border/60 px-3 py-2.5 text-[11px] font-medium text-primary shadow-lg shadow-black/20 transition-colors hover:brightness-125 sm:px-4 lg:hidden"
      >
        <span className="hidden sm:inline">Show Contacts</span>
        <ChevronDown
          className={cn(
            "size-4 transition-transform sm:hidden",
            open && "rotate-180"
          )}
        />
        <ChevronDown
          className={cn(
            "hidden size-3.5 transition-transform sm:inline",
            open && "rotate-180"
          )}
        />
      </button>

      <div
        className={cn(
          "overflow-hidden transition-[max-height,opacity,padding] duration-500 ease-in-out",
          open
            ? "max-h-[600px] opacity-100 px-5 pb-5 sm:px-6 sm:pb-6"
            : "max-h-0 opacity-0 px-0 pb-0 sm:px-0 sm:pb-0 lg:max-h-[600px] lg:opacity-100 lg:px-5 lg:pb-5 lg:sm:px-6 lg:sm:pb-6",
          !open && "lg:block"
        )}
      >
        <div className="mb-4 h-px bg-border/60" />

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          {contacts.map((item) => (
            <li key={item.label} className="flex min-w-0 items-center gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-border/70 bg-background/40 text-primary">
                <item.icon className="size-4" />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                  {item.label}
                </p>
                <a
                  href={item.href}
                  className="block truncate text-sm text-foreground/90 transition-colors hover:text-primary"
                >
                  {item.value}
                </a>
              </div>
            </li>
          ))}
        </ul>

        {socials.length > 0 && (
          <>
            <div className="mb-4 mt-4 h-px bg-border/60" />
            <div className="flex items-center justify-start gap-3 lg:justify-center">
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
          </>
        )}
      </div>
    </aside>
  );
}
