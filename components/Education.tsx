import { Award, BookOpenCheck, GraduationCap, Trophy } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { portfolioData } from "@/data/portfolio";

export function Education() {
  const { education, certifications, activities } = portfolioData;

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-b border-white/8 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            id="education-heading"
            eyebrow="Background"
            title="Education, Certifications &amp; Achievements"
            description="Academic foundation in Artificial Intelligence & Data Science alongside verified coursework certifications and hackathon experience."
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Education Timeline / Card */}
          <Reveal className="lg:col-span-6" delay={0.05}>
            <div className="h-full rounded-2xl border border-white/10 bg-surface p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 text-accent">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-mono text-xs text-accent uppercase tracking-wider">
                    Academic Profile
                  </p>
                  <h3 className="font-display text-xl font-semibold text-foreground">
                    {education.institution}
                  </h3>
                </div>
              </div>

              <div className="relative mt-7 border-l border-white/12 pl-6">
                <span
                  aria-hidden="true"
                  className="absolute top-1.5 -left-[5px] h-2.5 w-2.5 rounded-full bg-accent ring-4 ring-surface"
                />
                <p className="text-base leading-relaxed font-medium text-foreground sm:text-lg">
                  {education.program}
                </p>

                <dl className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-white/8 bg-background/70 px-4 py-3">
                    <dt className="font-mono text-[11px] text-subtle uppercase">
                      Graduation
                    </dt>
                    <dd className="mt-1 font-display text-lg font-semibold text-foreground">
                      {education.expectedGraduation}
                    </dd>
                  </div>
                  <div className="rounded-xl border border-white/8 bg-background/70 px-4 py-3">
                    <dt className="font-mono text-[11px] text-subtle uppercase">
                      {education.cgpaLabel}
                    </dt>
                    <dd className="mt-1 font-mono text-lg font-semibold text-accent">
                      {education.cgpa}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </Reveal>

          {/* Achievements & Activities */}
          <Reveal className="lg:col-span-6" delay={0.1}>
            <div className="flex h-full flex-col justify-between gap-4">
              {activities.map((activity, idx) => {
                const Icon = idx === 0 ? Trophy : BookOpenCheck;
                return (
                  <article
                    key={activity.id}
                    className="flex flex-1 flex-col justify-center rounded-2xl border border-white/8 bg-surface p-6 transition-colors duration-200 hover:border-accent/30 sm:p-7"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-background text-accent">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <h3 className="font-display text-lg font-semibold text-foreground">
                          {activity.title}
                        </h3>
                      </div>

                      {activity.period ? (
                        <span className="rounded-md border border-white/10 bg-background px-2.5 py-1 font-mono text-xs text-muted">
                          {activity.period}
                        </span>
                      ) : null}
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                      {activity.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Certifications */}
        <Reveal delay={0.14}>
          <div className="mt-8">
            <h3 className="mb-4 font-mono text-xs font-medium tracking-widest text-accent uppercase">
              Certifications
            </h3>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {certifications.map((cert) => (
                <article
                  key={cert.id}
                  className="flex items-start justify-between gap-4 rounded-2xl border border-white/8 bg-surface p-5 transition-colors duration-200 hover:border-accent/30 sm:p-6"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-accent/25 bg-accent/10 text-accent">
                      <Award className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <h4 className="font-display text-base font-semibold text-foreground sm:text-lg">
                        {cert.title}
                      </h4>
                      <p className="mt-1 text-sm text-muted">{cert.issuer}</p>
                    </div>
                  </div>

                  <div className="shrink-0 text-right">
                    <span className="inline-block rounded-md border border-accent/30 bg-accent/10 px-2.5 py-1 font-mono text-xs font-semibold text-accent">
                      {cert.grade}
                    </span>
                    <p className="mt-1.5 font-mono text-xs text-subtle">
                      {cert.date}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
