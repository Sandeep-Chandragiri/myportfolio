import {
  Brain,
  Code2,
  Cpu,
  Database,
  Server,
  Wrench,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { portfolioData, type SkillGroup } from "@/data/portfolio";

const iconMap: Record<SkillGroup["iconName"], typeof Code2> = {
  code: Code2,
  brain: Brain,
  server: Server,
  database: Database,
  cpu: Cpu,
  wrench: Wrench,
};

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-white/8 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            id="skills-heading"
            eyebrow="Capabilities"
            title="Technical Skills"
            description="Languages, LLM/RAG workflows, Python and Java backend frameworks, relational and NoSQL databases, and inference tooling."
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {portfolioData.skillGroups.map((group, index) => {
            const Icon = iconMap[group.iconName];
            return (
              <Reveal key={group.id} delay={index * 0.04}>
                <div className="flex h-full flex-col rounded-2xl border border-white/8 bg-surface p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/35">
                  <div className="mb-5 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-accent/25 bg-accent/10 text-accent">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-foreground">
                      {group.title}
                    </h3>
                  </div>

                  <ul className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-md border border-white/10 bg-background/70 px-3 py-1.5 text-sm font-medium text-foreground/90 transition-colors hover:border-accent/35 hover:text-accent"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
