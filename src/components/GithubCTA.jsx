import { ArrowUpRight, Github } from "lucide-react";
import { githubCta, profile } from "../data/content";
import { Reveal, Sparkle } from "./ui";

export default function GithubCTA() {
  return (
    <section id="github" className="relative py-12 lg:py-16">
      <div className="shell">
        <Reveal>
          <div className="relative overflow-hidden rounded-[24px] border border-violet-400/15 bg-[linear-gradient(150deg,rgba(45,17,78,.85),rgba(20,8,37,.9))] px-6 py-12 text-center sm:px-12">
            <div className="pointer-events-none absolute inset-x-0 -top-24 mx-auto h-48 w-[70%] rounded-full bg-violet-500/25 blur-[80px]" />
            <div className="pointer-events-none absolute inset-0 opacity-[0.25] [background-image:radial-gradient(rgba(196,169,255,.35)_1px,transparent_1px)] [background-size:26px_26px] [mask-image:radial-gradient(60%_60%_at_50%_50%,#000,transparent)]" />

            <Sparkle size={12} className="mx-auto mb-4 text-violet-300/60" />

            <p className="section-label justify-center text-[11px] tracking-[0.3em]">{githubCta.label}</p>

            <h2 className="mt-4 font-display text-[clamp(1.6rem,3.2vw,2.2rem)] font-bold tracking-[-0.025em]">
              {githubCta.title} <span className="gradient-text">{githubCta.highlight}</span>
            </h2>

            <p className="mx-auto mt-4 max-w-[560px] text-[14px] leading-[1.8] text-violet-100/45">
              {githubCta.subtitle}
            </p>

            <a
              href={profile.socials.github || "#"}
              target="_blank"
              rel="noreferrer noopener"
              className="btn btn-primary mt-7"
            >
              <Github size={15} strokeWidth={2} />
              {githubCta.button.label}
              <ArrowUpRight size={15} strokeWidth={2.4} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
