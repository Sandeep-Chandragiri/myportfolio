"use client";

import { CheckCircle2, ExternalLink } from "lucide-react";
import { useState } from "react";
import { ProjectVisual } from "@/components/ProjectVisual";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { GitHubIcon } from "@/components/SocialIcons";
import { portfolioData, type ProjectItem } from "@/data/portfolio";

type FilterValue = "all" | ProjectItem["filterGroup"];

const FILTER_OPTIONS: { value: FilterValue; label: string }[] = [
  { value: "all", label: "All Projects" },
  { value: "ai-ml", label: "AI & ML" },
  { value: "web", label: "Web & Full-Stack" },
  { value: "python", label: "Python" },
];

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");

  const filteredProjects =
    activeFilter === "all"
      ? portfolioData.projects
      : portfolioData.projects.filter(
          (project) => project.filterGroup === activeFilter
        );

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-white/8 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <SectionHeader
              id="projects-heading"
              eyebrow="Selected Work"
              title="Featured Projects"
              description="Projects spanning computer vision inference, generative AI, full-stack web engineering, machine learning, and Python software development."
            />
          </Reveal>

          <Reveal delay={0.05} className="mb-10 sm:mb-12">
            <div
              role="group"
              aria-label="Filter projects by category"
              className="inline-flex flex-wrap gap-1.5 rounded-xl border border-white/10 bg-surface p-1.5"
            >
              {FILTER_OPTIONS.map((option) => {
                const isSelected = activeFilter === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setActiveFilter(option.value)}
                    aria-pressed={isSelected}
                    className={`min-h-9 cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition-colors sm:text-sm ${
                      isSelected
                        ? "bg-accent text-background font-semibold"
                        : "text-muted hover:bg-white/5 hover:text-foreground"
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
          {filteredProjects.map((project, index) => {
            const spanClass =
              activeFilter === "all" && index < 2
                ? "lg:col-span-3"
                : filteredProjects.length === 1
                  ? "md:col-span-2 lg:col-span-6"
                  : activeFilter !== "all" && filteredProjects.length === 2
                    ? "lg:col-span-3"
                    : "lg:col-span-2";
            const hasLinks = Boolean(project.githubUrl || project.liveUrl);

            return (
              <Reveal
                key={project.id}
                delay={index * 0.04}
                className={spanClass}
              >
                <article className="group flex h-full flex-col rounded-2xl border border-white/8 bg-surface p-5 transition-all duration-200 hover:-translate-y-1 hover:border-accent/35 hover:shadow-xl hover:shadow-black/30 sm:p-6">
                  <ProjectVisual project={project} />

                  <div className="mt-5 flex flex-1 flex-col">
                    <p className="font-mono text-xs font-medium tracking-wider text-accent uppercase">
                      {project.category}
                    </p>

                    <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-foreground">
                      {project.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
                      {project.description}
                    </p>

                    <dl className="mt-4 space-y-2.5 rounded-xl border border-white/8 bg-background/55 p-3.5 text-xs leading-relaxed sm:text-sm">
                      <div>
                        <dt className="font-mono text-[11px] font-semibold tracking-wider text-subtle uppercase">
                          Problem
                        </dt>
                        <dd className="mt-0.5 text-foreground/85">
                          {project.problem}
                        </dd>
                      </div>
                      <div className="border-t border-white/6 pt-2.5">
                        <dt className="font-mono text-[11px] font-semibold tracking-wider text-accent/90 uppercase">
                          Solution
                        </dt>
                        <dd className="mt-0.5 text-foreground/85">
                          {project.solution}
                        </dd>
                      </div>
                    </dl>

                    <ul
                      aria-label={`Key features of ${project.title}`}
                      className="mt-4 flex-1 space-y-1.5"
                    >
                      {project.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2 text-xs leading-relaxed text-muted sm:text-sm"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent/85"
                            aria-hidden="true"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <ul
                      aria-label={`Technologies used in ${project.title}`}
                      className="mt-5 flex flex-wrap gap-1.5"
                    >
                      {project.technologies.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-md border border-white/10 bg-background/70 px-2.5 py-1 font-mono text-xs text-foreground/85"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-4">
                      {hasLinks ? (
                        <div className="flex flex-wrap items-center gap-3">
                          {project.githubUrl ? (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-white/12 bg-background px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:border-accent/45 hover:text-accent"
                            >
                              <GitHubIcon
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                              <span>GitHub</span>
                            </a>
                          ) : null}
                          {project.liveUrl ? (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-accent px-3.5 py-2 text-xs font-semibold text-background transition-all hover:brightness-105"
                            >
                              <span>Live Demo</span>
                              <ExternalLink
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                            </a>
                          ) : null}
                        </div>
                      ) : (
                        <span className="font-mono text-[11px] text-subtle">
                          Academic Project · Resume Verified
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
