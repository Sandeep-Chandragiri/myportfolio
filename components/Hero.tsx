"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Terminal } from "lucide-react";
import { ResumeButton } from "@/components/ResumeButton";
import {
  CodeChefIcon,
  GitHubIcon,
  LinkedInIcon,
} from "@/components/SocialIcons";
import { portfolioData } from "@/data/portfolio";

interface HeroProps {
  resumeAvailable: boolean;
}

export function Hero({ resumeAvailable }: HeroProps) {
  const { profile, hero } = portfolioData;

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-white/8 pt-14 pb-20 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32"
    >
      {/* Subtle top-edge radial ambient tint + masked architectural grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_75%_65%_at_50%_15%,#000_35%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 h-80 w-[min(780px,95vw)] -translate-x-1/2 rounded-full bg-accent/8 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        <motion.div
          initial={{ opacity: 0.94, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          {profile.availability.enabled ? (
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3.5 py-1.5 text-xs font-medium text-accent">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-accent"
              />
              <span>{profile.availability.label}</span>
            </div>
          ) : null}

          <p className="font-mono text-xs font-medium tracking-[0.2em] text-accent uppercase sm:text-sm">
            {hero.eyebrow}
          </p>

          <h1
            id="hero-heading"
            className="mt-3 font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
          >
            {hero.heading}
          </h1>

          <p className="mt-3 font-mono text-xs font-medium tracking-wide text-accent/90 sm:text-sm">
            {profile.title}
          </p>

          <p className="mt-4 max-w-2xl font-display text-xl leading-snug font-medium text-foreground/90 sm:text-2xl">
            {hero.headline}
          </p>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {hero.supportingText}
          </p>

          <div className="mt-8 flex flex-wrap items-start gap-3.5">
            <a
              href="#projects"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-background transition-all duration-200 hover:brightness-105 active:scale-[0.98]"
            >
              <span>{hero.primaryCta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <ResumeButton
              resumeAvailable={resumeAvailable}
              label={hero.secondaryCta}
            />

            <a
              href="#contact"
              className="inline-flex min-h-11 items-center px-3 py-2.5 text-sm font-medium text-muted underline decoration-white/20 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
            >
              {hero.tertiaryCta}
            </a>
          </div>

          <div className="mt-8 flex items-center gap-3 border-t border-white/8 pt-6">
            <span className="font-mono text-xs text-subtle uppercase tracking-wider">
              Profiles
            </span>
            <span aria-hidden="true" className="h-3 w-px bg-white/15" />
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chandragiri Sandeep on LinkedIn (opens in a new tab)"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-surface text-muted transition-colors hover:border-accent/40 hover:text-accent"
            >
              <LinkedInIcon className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chandragiri Sandeep on GitHub (opens in a new tab)"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-surface text-muted transition-colors hover:border-accent/40 hover:text-accent"
            >
              <GitHubIcon className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={profile.codechefUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chandragiri Sandeep on CodeChef (opens in a new tab)"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-surface text-muted transition-colors hover:border-accent/40 hover:text-accent"
            >
              <CodeChefIcon className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </motion.div>

        {/* Architectural abstract profile composition */}
        <motion.div
          initial={{ opacity: 0.94, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-surface p-6 shadow-2xl shadow-black/40 sm:p-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full border border-accent/15 bg-accent/5"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-8 -right-8 h-32 w-32 rounded-full border border-white/8"
            />

            <div className="relative flex items-center justify-between border-b border-white/8 pb-5">
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-accent/35 bg-accent/12 font-display text-lg font-bold tracking-tight text-accent">
                  {profile.monogram}
                </div>
                <div>
                  <p className="font-display text-base font-semibold text-foreground">
                    {profile.fullName}
                  </p>
                  <p className="font-mono text-xs text-muted">
                    {profile.university} · Class of {profile.expectedGraduation}
                  </p>
                </div>
              </div>
              <Terminal className="h-5 w-5 text-accent/80" aria-hidden="true" />
            </div>

            {/* Abstract geometric orbital visual */}
            <div
              aria-hidden="true"
              className="relative my-6 flex h-36 items-center justify-center overflow-hidden rounded-xl border border-white/8 bg-background/70"
            >
              <svg
                viewBox="0 0 320 140"
                className="h-full w-full"
                fill="none"
              >
                <defs>
                  <pattern
                    id="hero-dots"
                    width="16"
                    height="16"
                    patternUnits="userSpaceOnUse"
                  >
                    <circle cx="2" cy="2" r="1" fill="rgba(255,255,255,0.08)" />
                  </pattern>
                </defs>
                <rect width="320" height="140" fill="url(#hero-dots)" />
                <circle
                  cx="160"
                  cy="70"
                  r="52"
                  stroke="rgba(190,242,100,0.28)"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
                <circle
                  cx="160"
                  cy="70"
                  r="34"
                  stroke="rgba(255,255,255,0.14)"
                  strokeWidth="1"
                />
                <path
                  d="M52 70 H108 M212 70 H268"
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth="1"
                />
                <circle cx="108" cy="70" r="3.5" fill="#BEF264" />
                <circle cx="212" cy="70" r="3.5" fill="#BEF264" />
                <circle cx="160" cy="36" r="3" fill="rgba(245,243,238,0.7)" />
                <text
                  x="160"
                  y="75"
                  textAnchor="middle"
                  fill="#F5F3EE"
                  fontSize="13"
                  fontFamily="monospace"
                  fontWeight="600"
                  letterSpacing="2"
                >
                  AI &amp; BACKEND
                </text>
              </svg>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-medium text-muted">
                <Sparkles className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <span>Core Focus Areas</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {hero.focusAreas.map((focus) => (
                  <span
                    key={focus}
                    className="rounded-md border border-white/10 bg-background/70 px-2.5 py-1 font-mono text-xs text-foreground/90"
                  >
                    {focus}
                  </span>
                ))}
              </div>
            </div>

            <dl className="mt-6 grid grid-cols-2 gap-3 border-t border-white/8 pt-5">
              <div className="rounded-lg border border-white/6 bg-background/50 px-3 py-2.5">
                <dt className="font-mono text-[11px] text-subtle uppercase">
                  Specialization
                </dt>
                <dd className="mt-0.5 text-xs font-medium text-foreground">
                  AI &amp; Data Science
                </dd>
              </div>
              <div className="rounded-lg border border-white/6 bg-background/50 px-3 py-2.5">
                <dt className="font-mono text-[11px] text-subtle uppercase">
                  First-Year CGPA
                </dt>
                <dd className="mt-0.5 font-mono text-xs font-semibold text-accent">
                  {profile.cgpa}
                </dd>
              </div>
            </dl>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
