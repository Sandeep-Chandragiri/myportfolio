import { GraduationCap, Calendar, Award, Briefcase } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { portfolioData } from "@/data/portfolio";

const highlightIcons = [GraduationCap, Calendar, Award, Briefcase];

export function About() {
  const { about } = portfolioData;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-white/8 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            id="about-heading"
            eyebrow="About"
            title={about.heading}
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="space-y-5 lg:col-span-7" delay={0.05}>
            {about.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-base leading-relaxed text-muted sm:text-lg"
              >
                {paragraph}
              </p>
            ))}
          </Reveal>

          <Reveal className="lg:col-span-5" delay={0.1}>
            <dl className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {about.highlights.map((item, idx) => {
                const Icon = highlightIcons[idx % highlightIcons.length];
                return (
                  <div
                    key={item.label}
                    className="rounded-xl border border-white/8 bg-surface p-5 transition-colors duration-200 hover:border-accent/30"
                  >
                    <div className="flex items-center justify-between">
                      <dt className="font-mono text-xs text-subtle uppercase tracking-wider">
                        {item.label}
                      </dt>
                      <Icon
                        className="h-4 w-4 text-accent/85"
                        aria-hidden="true"
                      />
                    </div>
                    <dd className="mt-3 font-display text-lg font-semibold text-foreground">
                      {item.value}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
