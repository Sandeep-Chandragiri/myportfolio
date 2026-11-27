import { ExternalLink } from "lucide-react";
import { ProjectVisual } from "@/components/ProjectVisual";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { GitHubIcon } from "@/components/SocialIcons";
import { portfolioData } from "@/data/portfolio";

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-white/8 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            id="projects-heading"
            eyebrow="Selected Work"
            title="Featured Projects"
            description="Projects spanning computer vision inference, generative AI, full-stack web engineering, machine learning, and Python software development."
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
          {portfolioData.projects.map((project, index) => {
            const spanClass =
              index < 2 ? "lg:col-span-3" : "lg:col-span-2";
            const hasLinks = Boolean(project.githubUrl || project.liveUrl);

            return (
              <Reveal
                key={project.id}
                delay={index * 0.05}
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

                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted sm:text-base">
                      {project.description}
                    </p>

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

                    {hasLinks ? (
                      <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-white/8 pt-4">
                        {project.githubUrl ? (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-white/12 bg-background px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:border-accent/45 hover:text-accent"
                          >
                            <GitHubIcon className="h-3.5 w-3.5" aria-hidden="true" />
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
                    ) : null}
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
