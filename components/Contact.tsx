"use client";

import { ArrowUpRight, Check, Copy, Mail, Phone } from "lucide-react";
import { useState } from "react";
import { ResumeButton } from "@/components/ResumeButton";
import { Reveal } from "@/components/Reveal";
import {
  CodeChefIcon,
  GitHubIcon,
  LinkedInIcon,
} from "@/components/SocialIcons";
import { portfolioData } from "@/data/portfolio";

interface ContactProps {
  resumeAvailable: boolean;
}

export function Contact({ resumeAvailable }: ContactProps) {
  const { contact, profile } = portfolioData;
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-surface p-7 sm:p-12 lg:p-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -bottom-20 h-64 w-64 rounded-full bg-accent/8 blur-3xl"
            />

            <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="mb-3 inline-flex items-center gap-2 font-mono text-xs font-medium tracking-widest text-accent uppercase">
                  <span
                    aria-hidden="true"
                    className="inline-block h-1.5 w-1.5 rounded-full bg-accent"
                  />
                  Contact
                </p>

                <h2
                  id="contact-heading"
                  className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
                >
                  {contact.heading}
                </h2>

                <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                  {contact.description}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-background transition-all hover:brightness-105 active:scale-[0.98]"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>{contact.ctaLabel}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-white/12 bg-background px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent/40 hover:text-accent"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-accent" aria-hidden="true" />
                        <span>Email Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 text-muted" aria-hidden="true" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>

                  <ResumeButton resumeAvailable={resumeAvailable} label="Resume PDF" />
                </div>
              </div>

              <div className="space-y-3 lg:col-span-5">
                <a
                  href={`mailto:${profile.email}`}
                  className="group flex items-center justify-between gap-3 rounded-xl border border-white/8 bg-background/80 p-4 transition-colors hover:border-accent/40"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-surface text-accent">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] text-subtle uppercase">
                        Email
                      </p>
                      <p className="truncate text-sm font-medium text-foreground group-hover:text-accent">
                        {profile.email}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-subtle transition-colors group-hover:text-accent"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-xl border border-white/8 bg-background/80 p-4 transition-colors hover:border-accent/40"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-surface text-accent">
                      <LinkedInIcon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] text-subtle uppercase">
                        LinkedIn
                      </p>
                      <p className="truncate text-sm font-medium text-foreground group-hover:text-accent">
                        linkedin.com/in/chandragirisandeep
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-subtle transition-colors group-hover:text-accent"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-xl border border-white/8 bg-background/80 p-4 transition-colors hover:border-accent/40"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-surface text-accent">
                      <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] text-subtle uppercase">
                        GitHub
                      </p>
                      <p className="truncate text-sm font-medium text-foreground group-hover:text-accent">
                        github.com/Sandeep-Chandragiri
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-subtle transition-colors group-hover:text-accent"
                    aria-hidden="true"
                  />
                </a>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <a
                    href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                    className="group flex items-center justify-between gap-3 rounded-xl border border-white/8 bg-background/80 p-4 transition-colors hover:border-accent/40"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-surface text-accent">
                        <Phone className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-mono text-[11px] text-subtle uppercase">
                          Phone
                        </p>
                        <p className="truncate text-xs font-medium text-foreground group-hover:text-accent sm:text-sm">
                          {profile.phone}
                        </p>
                      </div>
                    </div>
                  </a>

                  <a
                    href={profile.codechefUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 rounded-xl border border-white/8 bg-background/80 p-4 transition-colors hover:border-accent/40"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-surface text-accent">
                        <CodeChefIcon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-mono text-[11px] text-subtle uppercase">
                          CodeChef
                        </p>
                        <p className="truncate text-xs font-medium text-foreground group-hover:text-accent sm:text-sm">
                          kl_2500080219
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-subtle transition-colors group-hover:text-accent"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
