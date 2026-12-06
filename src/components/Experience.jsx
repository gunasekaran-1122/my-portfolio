import { experience } from "../data/content";
import { Chip, Reveal, Sparkle } from "./ui";

export default function Experience() {
  return (
    <section id="experience" className="relative py-16 lg:py-20">
      <div className="shell">
        <Reveal>
          <span className="section-label section-label--line">My Experience</span>
        </Reveal>

        <div className="relative mt-10">
          {experience.map((job, i) => (
            <Reveal key={job.role + job.company} delay={0.08 + i * 0.08}>
              <div className="relative pl-8 sm:pl-10">
                {/* timeline rail */}
                <span className="absolute left-[3px] top-2 h-full w-px bg-gradient-to-b from-violet-400/40 via-violet-500/20 to-transparent" />
                <span className="absolute left-0 top-2 grid h-[9px] w-[9px] place-items-center rounded-full bg-violet-400 shadow-[0_0_14px_3px_rgba(168,85,247,.65)]" />

                <article className="card card-hover p-7 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="eyebrow">{job.period}</p>
                      <h3 className="mt-3 font-display text-[clamp(1.2rem,2.2vw,1.55rem)] font-bold tracking-[-0.02em]">
                        {job.role}
                      </h3>
                      <p className="mt-1.5 text-[13.5px] font-medium text-violet-100/80">{job.company}</p>
                      <p className="mt-0.5 text-[12.5px] text-violet-200/40">{job.location}</p>
                    </div>

                    {job.type ? (
                      <span className="rounded-full border border-violet-400/25 bg-violet-500/10 px-3.5 py-1.5 text-[11.5px] font-medium text-violet-200">
                        {job.type}
                      </span>
                    ) : null}
                  </div>

                  <div className="mt-7 grid gap-x-10 gap-y-4 sm:grid-cols-2">
                    {job.points.map((point) => (
                      <div key={point} className="flex items-start gap-3">
                        <Sparkle size={11} className="mt-[5px] shrink-0 text-violet-400" />
                        <p className="text-[13.5px] leading-[1.7] text-violet-200/55">{point}</p>
                      </div>
                    ))}
                  </div>

                  {job.tech?.length ? (
                    <div className="mt-8">
                      <p className="text-[10.5px] uppercase tracking-[0.26em] text-violet-200/35">
                        Technologies Used
                      </p>
                      <div className="mt-3.5 flex flex-wrap gap-2">
                        {job.tech.map((t) => (
                          <Chip key={t}>{t}</Chip>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </article>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
