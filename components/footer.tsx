import Link from "next/link";
import { Mail } from "lucide-react";

import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";

const socials = [
  {
    label: "GitHub",
    href: "https://github.com/",
    icon: GithubIcon,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/",
    icon: LinkedinIcon,
  },
  {
    label: "Email",
    href: "mailto:hello@example.com",
    icon: Mail,
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border/60 pb-28 md:py-4 ">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 xl:max-w-7xl md:flex-row">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Mohsin. All rights reserved.
        </p>
        <div className="flex items-center gap-4">
          {socials.map((social) => (
            <Link
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              className="text-muted-foreground transition-colors hover:text-primary"
            >
              <social.icon className="size-5" />
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
