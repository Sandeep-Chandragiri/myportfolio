import { BookOpenCheck, GraduationCap, Terminal } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { portfolioData } from "@/data/portfolio";

export function Education() {
  const { education, activities } = portfolioData;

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
            title="Education & Learning"
            description="Academic foundation in Artificial Intelligence & Data Science alongside collaborative coding and full-stack training."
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

                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {education.note}
                </p>

                <dl className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-white/8 bg-background/70 px-4 py-3">
                    <dt className="font-mono text-[11px] text-subtle uppercase">
                      Expected Graduation
                    </dt>
                    <dd className="mt-1 font-display text-lg font-semibold text-foreground">
                      {education.expectedGraduation}
                    </dd>
                  </div>
                  <div className="rounded-xl border border-white/8 bg-background/70 px-4 py-3">
                    <dt className="font-mono text-[11px] text-subtle uppercase">
                      CGPA
                    </dt>
                    <dd className="mt-1 font-mono text-lg font-semibold text-accent">
                      {education.cgpa}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </Reveal>

          {/* Activities & Learning */}
          <Reveal className="lg:col-span-6" delay={0.1}>
            <div className="flex h-full flex-col justify-between gap-4">
              {activities.map((activity, idx) => {
                const Icon = idx === 0 ? Terminal : BookOpenCheck;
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
      </div>
    </section>
  );
}
