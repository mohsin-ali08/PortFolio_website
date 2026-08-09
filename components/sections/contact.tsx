"use client";

import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";

import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/fade-in";
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";
import { EmptyState } from "@/components/empty-state";

interface ContactPreviewProps {
  email: string | null;
  githubUrl: string | null;
  linkedinUrl: string | null;
}

export function ContactPreview({
  email,
  githubUrl,
  linkedinUrl,
}: ContactPreviewProps) {
  const hasContact = Boolean(email || githubUrl || linkedinUrl);

  return (
    <section className="scroll-mt-24 py-20">
      <FadeIn>
        {!hasContact ? (
          <EmptyState
            title="No contact info yet"
            description="Add contact details to the profile table to see this section."
          />
        ) : (
          <div className="card-surface max-w-full overflow-hidden p-10 text-center sm:p-14">
            <h2 className="break-words text-section-title">
              Let&apos;s work together
            </h2>
            <p className="mx-auto mt-3 max-w-xl break-words text-muted-foreground">
              Have a project in mind or just want to say hi? My inbox is always
              open — I&apos;ll get back to you as soon as I can.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              {email && (
                <Button
                  asChild
                  size="lg"
                  variant="gold"
                  className="max-w-full whitespace-normal"
                >
                  <a href={`mailto:${email}`}>
                    <Mail />
                    <span className="break-all">{email}</span>
                  </a>
                </Button>
              )}
              <div className="flex items-center gap-2">
                {githubUrl && (
                  <Button
                    asChild
                    size="icon"
                    variant="outline"
                    aria-label="GitHub"
                  >
                    <a
                      href={githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <GithubIcon className="size-5" />
                    </a>
                  </Button>
                )}
                {linkedinUrl && (
                  <Button
                    asChild
                    size="icon"
                    variant="outline"
                    aria-label="LinkedIn"
                  >
                    <a
                      href={linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <LinkedinIcon className="size-5" />
                    </a>
                  </Button>
                )}
              </div>
            </div>
            <div className="mt-8">
              <Link
                href="/contact"
                className="inline-flex items-center gap-1 text-sm font-medium text-primary transition-colors hover:text-primary/80"
              >
                Go to contact page
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        )}
      </FadeIn>
    </section>
  );
}
