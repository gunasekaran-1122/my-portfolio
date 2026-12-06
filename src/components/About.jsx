import { GraduationCap, LayoutGrid, MapPin, Sparkles } from "lucide-react";
import { about, profile } from "../data/content";
import { Reveal, SectionHeading, Sparkle } from "./ui";

export default function About() {
  return (
    <section id="about" className="relative py-20 lg:py-28">
      <div className="section-glow -left-40 top-1/3 h-[420px] w-[420px]" />

      <div className="shell relative">
        <SectionHeading
          label={about.label}
          title={about.title}
          highlight={about.highlight}
          subtitle={about.subtitle}
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.3fr_1fr]">
          {/* ---------------- Who am I ---------------- */}
          <Reveal>
            <article className="card card-hover flex h-full flex-col p-7 sm:p-9">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <span className="icon-badge h-9 w-9 rounded-[10px]">
                    <Sparkles size={16} strokeWidth={1.8} />
                  </span>
                  <span className="eyebrow">Who am I ?</span>
                </div>
                <Sparkle size={14} className="mt-1 text-violet-300/35" />
              </div>

              <h3 className="mt-7 font-display text-[clamp(1.35rem,2.4vw,1.7rem)] font-bold leading-[1.25] tracking-[-0.02em]">
                <span className="block">I&apos;m {profile.name},</span>
                <span className="gradient-text block">{profile.role}</span>
              </h3>

              <div className="mt-6 space-y-4 text-[14.5px] leading-[1.85] text-violet-200/50">
                {about.paragraphs.map((p) => (
                  <p key={p.slice(0, 32)}>{p}</p>
                ))}
              </div>

              <div className="mt-auto pt-8">
                <div className="hairline" />
                <div className="mt-6 grid grid-cols-2 gap-5">
                  <div className="flex items-start gap-3">
                    <MapPin size={16} strokeWidth={1.7} className="mt-0.5 shrink-0 text-violet-300" />
                    <div>
                      <p className="text-[10.5px] uppercase tracking-[0.22em] text-violet-200/35">
                        Based in
                      </p>
                      <p className="mt-1 text-[13.5px] font-semibold text-white">{profile.location}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <LayoutGrid size={16} strokeWidth={1.7} className="mt-0.5 shrink-0 text-violet-300" />
                    <div>
                      <p className="text-[10.5px] uppercase tracking-[0.22em] text-violet-200/35">Focus</p>
                      <p className="mt-1 text-[13.5px] font-semibold text-white">{profile.focus}</p>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>

          {/* ---------------- Experience + education ---------------- */}
          <div className="flex flex-col gap-6">
            <Reveal delay={0.08}>
              <article className="card card-hover flex flex-1 flex-col p-7">
                <p className="eyebrow">Professional Experience</p>

                <div className="mt-4 flex items-baseline gap-2">
                  <span className="font-display text-[2.2rem] font-bold leading-none text-white">
                    {about.experienceCard.value}
                  </span>
                  <span className="font-display text-[1.05rem] font-semibold text-violet-400">
                    {about.experienceCard.unit}
                  </span>
                </div>

                <p className="mt-4 text-[13.5px] font-medium text-violet-100/85">
                  {about.experienceCard.role}
                </p>
                <p className="mt-1 text-[12.5px] text-violet-200/40">
                  {about.experienceCard.company}
                  <span className="mx-1.5 text-violet-200/25">·</span>
                  {about.experienceCard.period}
                </p>
              </article>
            </Reveal>

            <Reveal delay={0.16}>
              <article className="card card-hover relative flex flex-1 flex-col overflow-hidden p-7">
                <p className="eyebrow">Education</p>

                <p className="mt-4 font-display text-[1.55rem] font-bold leading-none text-white">
                  {about.educationCard.degree}
                </p>
                <p className="mt-3 text-[13.5px] font-medium text-violet-100/85">
                  {about.educationCard.field}
                </p>
                <p className="mt-1 text-[12.5px] text-violet-200/40">{about.educationCard.school}</p>
                <p className="mt-1 text-[12.5px] text-violet-200/40">{about.educationCard.period}</p>

                <GraduationCap
                  size={52}
                  strokeWidth={1}
                  className="pointer-events-none absolute -bottom-2 -right-2 text-violet-400/[0.07]"
                />
              </article>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
