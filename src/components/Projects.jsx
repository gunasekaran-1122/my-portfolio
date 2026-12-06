import { ArrowUpRight } from "lucide-react";
import { projects } from "../data/content";
import { Chip, Reveal, SectionHeading, Sparkle } from "./ui";

function ProjectCard({ project, featured = false }) {
  return (
    <article className="card card-hover group flex h-full flex-col overflow-hidden">
      {/* ---------------- Cover (real screenshot or CSS) ---------------- */}
      <div className="p-3.5 pb-0 sm:p-4 sm:pb-0">
        <div
          className={`project-cover ${
            project.cover
              ? "project-cover--image"
              : "grid place-items-center px-6 py-9 text-center"
          }`}
        >
          {project.cover ? (
            <>
              <picture>
                <source srcSet={project.cover} type="image/webp" />
                <img
                  src={project.coverFallback || project.cover}
                  alt={`${project.title} — ${project.subtitle}`}
                  className="project-cover__img"
                  loading="lazy"
                  width="1200"
                  height="571"
                />
              </picture>
              <span className="project-cover__shade" aria-hidden="true" />
            </>
          ) : (
            <>
              <div className="project-cover__orb -left-10 -top-12" />
              <div className="project-cover__orb -bottom-16 -right-10 animate-delay-2" />

              <span className="absolute left-4 top-3.5 z-10 text-[10px] font-medium uppercase tracking-[0.26em] text-violet-200/35">
                Project / {project.index}
              </span>

              <div className="relative z-10">
                <p className="text-[10px] font-medium uppercase tracking-[0.32em] text-violet-200/55">
                  {project.category}
                </p>
                <h3 className="mt-3 font-display text-[clamp(1.1rem,2vw,1.42rem)] font-bold leading-tight tracking-[-0.02em] text-white">
                  {project.coverTitle}
                </h3>
                <p className="mt-2 text-[12.5px] text-violet-100/50">{project.coverTagline}</p>

                <div className="mx-auto mt-6 flex w-[130px] items-center justify-center gap-2">
                  <span className="h-px flex-1 bg-gradient-to-r from-transparent to-violet-300/50" />
                  <span className="h-1 w-1 rounded-full bg-violet-200 shadow-[0_0_10px_2px_rgba(196,169,255,.8)]" />
                  <span className="h-px flex-1 bg-gradient-to-l from-transparent to-violet-300/50" />
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* ---------------- Body ---------------- */}
      <div className="flex flex-1 flex-col p-6 pt-5">
        <div className="flex items-center justify-between gap-4">
          <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-violet-200/35">
            {project.kind || (featured ? "Featured Project" : project.category)}
          </p>
          <p className="font-mono text-[10.5px] tracking-[0.14em] text-violet-200/30">
            {project.index} / {String(projects.items.length).padStart(2, "0")}
          </p>
        </div>

        <h3 className="mt-3 font-display text-[clamp(1.15rem,2vw,1.4rem)] font-bold tracking-[-0.02em]">
          {project.title}
        </h3>
        <p className="mt-1 text-[12.5px] font-medium text-violet-300/80">{project.subtitle}</p>

        <p className="mt-4 text-[13.5px] leading-[1.75] text-violet-200/45">{project.description}</p>

        <div className="mt-5">
          <p className="text-[10px] uppercase tracking-[0.26em] text-violet-200/30">Technologies Used</p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {project.tech.map((t) => (
              <Chip key={t}>{t}</Chip>
            ))}
          </div>
        </div>

        <div className="mt-auto flex items-center gap-5 pt-6">
          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer noopener"
              className="group/link inline-flex items-center gap-1.5 text-[13px] font-medium text-violet-100/80 transition-colors hover:text-white"
            >
              Explore on GitHub
              <ArrowUpRight
                size={13}
                className="transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
              />
            </a>
          ) : null}
          {project.live ? (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-violet-300/70 transition-colors hover:text-white"
            >
              Live Demo
              <ArrowUpRight size={13} />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

function RowLabel({ label, from, to }) {
  return (
    <Reveal>
      <div className="flex items-center gap-3">
        <span className="section-label section-label--line">{label}</span>
        <span className="font-mono text-[10.5px] tracking-[0.18em] text-violet-200/25">
          /{from}—{to}
        </span>
      </div>
    </Reveal>
  );
}

export default function Projects() {
  const featured = projects.items.slice(0, 2);
  const more = projects.items.slice(2);

  return (
    <section id="projects" className="relative py-20 lg:py-28">
      <div className="section-glow -left-32 top-40 h-[420px] w-[420px]" />

      <div className="shell relative">
        <SectionHeading
          label={projects.label}
          title={projects.title}
          highlight={projects.highlight}
          subtitle={projects.subtitle}
        />

        <div className="mt-14">
          <RowLabel label={projects.featuredLabel} from="01" to="02" />
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {featured.map((p, i) => (
              <Reveal key={p.index} delay={i * 0.08}>
                <ProjectCard project={p} featured />
              </Reveal>
            ))}
          </div>
        </div>

        {more.length ? (
          <div className="mt-14">
            <RowLabel label={projects.moreLabel} from="03" to={String(projects.items.length).padStart(2, "0")} />
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {more.map((p, i) => (
                <Reveal key={p.index} delay={i * 0.08}>
                  <ProjectCard project={p} />
                </Reveal>
              ))}
            </div>
          </div>
        ) : null}

        <Reveal>
          <div className="mt-10 flex items-center justify-center gap-3 text-violet-200/30">
            <Sparkle size={11} />
            <span className="text-[11px] uppercase tracking-[0.28em]">More on GitHub</span>
            <Sparkle size={11} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
