import {
  Brain,
  Code2,
  Cpu,
  Globe,
  Palette,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { portfolioData, type SkillGroup } from "@/data/portfolio";

const iconMap: Record<SkillGroup["iconName"], typeof Code2> = {
  code: Code2,
  globe: Globe,
  brain: Brain,
  cpu: Cpu,
  wrench: Wrench,
  palette: Palette,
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
            description="Core languages, web engineering, AI/ML foundations, deep learning inference tools, and design disciplines I work with."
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

        <Reveal delay={0.18}>
          <div className="mt-6 flex flex-col justify-between gap-5 rounded-2xl border border-accent/20 bg-surface p-6 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-accent/25 bg-accent/10 text-accent">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-base font-semibold text-foreground sm:text-lg">
                  Quality Assurance &amp; Areas of Interest
                </h3>
                <p className="mt-1 text-sm text-muted">
                  {portfolioData.profile.internshipFocus}
                </p>
              </div>
            </div>

            <ul className="flex flex-wrap gap-2 sm:justify-end">
              {portfolioData.profile.areasOfInterest.map((area) => (
                <li
                  key={area}
                  className="rounded-md border border-accent/25 bg-accent/8 px-3 py-1.5 font-mono text-xs font-medium text-accent"
                >
                  {area}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
