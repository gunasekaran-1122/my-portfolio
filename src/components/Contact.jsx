import { ArrowUpRight } from "lucide-react";
import { contact, profile } from "../data/content";
import { Reveal, SectionHeading, SocialIcon, Sparkle } from "./ui";

export default function Contact() {
  const cardCols =
    contact.cards.length >= 4
      ? "lg:grid-cols-4"
      : contact.cards.length === 3
        ? "lg:grid-cols-3"
        : "lg:grid-cols-2";

  return (
    <section id="contact" className="relative py-20 lg:py-28">
      <div className="section-glow right-0 top-24 h-[420px] w-[420px]" />

      <div className="shell relative">
        <SectionHeading
          label={contact.label}
          title={contact.title}
          highlight={contact.highlight}
          subtitle={contact.subtitle}
        />

        {/* ---------------- Hire card ---------------- */}
        <Reveal>
          <div className="relative mt-14 overflow-hidden rounded-[24px] border border-violet-400/20 px-6 py-11 text-center sm:px-12">
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(120%_140%_at_50%_-10%,#33125c_0%,#200b3a_42%,#110620_82%,#0a0414_100%)]" />
            <div className="absolute inset-0 -z-10 opacity-30 [background-image:linear-gradient(rgba(196,169,255,.06)_1px,transparent_1px),linear-gradient(90deg,rgba(196,169,255,.06)_1px,transparent_1px)] [background-size:42px_42px] [mask-image:radial-gradient(65%_65%_at_50%_45%,#000,transparent)]" />

            <span className="inline-flex items-center gap-2 rounded-full border border-violet-300/25 bg-white/[0.03] px-3.5 py-1.5 text-[11.5px] font-medium text-violet-100/80">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
              </span>
              {profile.availability}
            </span>

            <h3 className="mt-6 font-display text-[clamp(1.35rem,3vw,1.9rem)] font-bold tracking-[-0.025em]">
              {contact.hireCard.title}{" "}
              <span className="gradient-text">{contact.hireCard.highlight}</span>
            </h3>

            <p className="mx-auto mt-4 max-w-[620px] text-[14px] leading-[1.85] text-violet-100/45">
              {contact.hireCard.description}
            </p>

            <a href={`mailto:${profile.email}`} className="btn btn-primary mt-8">
              {contact.hireCard.button.label}
              <ArrowUpRight size={15} strokeWidth={2.4} />
            </a>
          </div>
        </Reveal>

        {/* ---------------- Social cards ---------------- */}
        <div className={`mt-6 grid gap-5 sm:grid-cols-2 ${cardCols}`}>
          {contact.cards.map((card, i) => (
            <Reveal key={card.key} delay={i * 0.06}>
              <a
                href={card.href}
                target={card.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer noopener"
                className="card card-hover group flex h-full flex-col p-6"
              >
                <span className="icon-badge h-11 w-11 rounded-xl">
                  <SocialIcon name={card.key} size={17} />
                </span>

                <h4 className="mt-5 font-display text-[15.5px] font-semibold text-white">{card.title}</h4>
                <p className="mt-1 text-[12.5px] text-violet-200/40">{card.description}</p>
                <p className="mt-4 break-all text-[12.5px] text-violet-100/70">{card.value}</p>

                <span className="mt-auto flex items-center gap-1.5 pt-6 text-[12.5px] font-medium text-violet-100/60 transition-colors group-hover:text-white">
                  {card.action}
                  <ArrowUpRight
                    size={12}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </span>
              </a>
            </Reveal>
          ))}
        </div>

        {/* ---------------- Direct email ---------------- */}
        <Reveal>
          <div className="mt-14 flex flex-col items-center text-center">
            <p className="text-[10.5px] uppercase tracking-[0.3em] text-violet-200/30">
              Prefer a direct email?
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-3 inline-flex items-center gap-2 font-display text-[clamp(1rem,2.2vw,1.3rem)] font-semibold text-violet-100/85 transition-colors hover:text-white"
            >
              {profile.email}
              <Sparkle size={12} className="text-violet-400/70" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
