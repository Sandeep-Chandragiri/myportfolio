"use client";

import { ArrowUp } from "lucide-react";
import { useSyncExternalStore } from "react";
import {
  CodeChefIcon,
  GitHubIcon,
  LinkedInIcon,
} from "@/components/SocialIcons";
import { portfolioData } from "@/data/portfolio";

const emptySubscribe = () => () => {};

export function Footer() {
  const { profile } = portfolioData;
  const year = useSyncExternalStore(
    emptySubscribe,
    () => new Date().getFullYear(),
    () => 2026
  );

  return (
    <footer className="border-t border-white/8 bg-surface/40">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <p className="font-display text-base font-semibold text-foreground">
            {profile.fullName}
          </p>
          <p className="mt-1 text-sm text-muted">{profile.tagline}</p>
          <p className="mt-2 font-mono text-xs text-subtle">
            &copy; {year} {profile.fullName}. All rights reserved.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile (opens in a new tab)"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-surface text-muted transition-colors hover:border-accent/40 hover:text-accent"
          >
            <LinkedInIcon className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile (opens in a new tab)"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-surface text-muted transition-colors hover:border-accent/40 hover:text-accent"
          >
            <GitHubIcon className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href={profile.codechefUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="CodeChef profile (opens in a new tab)"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-surface text-muted transition-colors hover:border-accent/40 hover:text-accent"
          >
            <CodeChefIcon className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href="#home"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-white/10 bg-surface px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:border-accent/40 hover:text-accent"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
