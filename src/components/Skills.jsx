import { skills } from "../data/content";
import { Chip, Reveal, SectionHeading, Sparkle } from "./ui";

export default function Skills() {
  return (
    <section id="skills" className="relative py-20 lg:py-28">
      <div className="section-glow right-0 top-10 h-[380px] w-[380px]" />

      <div className="shell relative">
        <SectionHeading
          label={skills.label}
          title={skills.title}
          highlight={skills.highlight}
          subtitle={skills.subtitle}
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skills.groups.map((group, i) => (
            <Reveal key={group.index} delay={0.06 + i * 0.08}>
              <article className="card card-hover group h-full p-7">
                <div className="flex items-start justify-between">
                  <span className="font-display text-[2rem] font-bold leading-none text-violet-400/[0.16] transition-colors duration-500 group-hover:text-violet-400/25">
                    {group.index}
                  </span>
                  <span className="icon-badge h-8 w-8 rounded-[9px] text-violet-300/80">
                    <Sparkle size={13} />
                  </span>
                </div>

                <h3 className="mt-6 font-display text-[16.5px] font-semibold tracking-[-0.01em] text-white">
                  {group.title}
                </h3>
                <p className="mt-1.5 text-[12.5px] text-violet-200/40">{group.subtitle}</p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <Chip key={item}>{item}</Chip>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
