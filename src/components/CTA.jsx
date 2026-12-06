import { ArrowUpRight } from "lucide-react";
import { cta } from "../data/content";
import { Reveal, Sparkle } from "./ui";

export default function CTA() {
  return (
    <section id="cta" className="relative py-12 lg:py-16">
      <div className="shell">
        <Reveal>
          <div className="relative overflow-hidden rounded-[24px] border border-violet-400/20 px-6 py-12 text-center sm:px-12">
            {/* background */}
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(120%_130%_at_50%_0%,#33125c_0%,#210b3c_40%,#120723_78%,#0a0414_100%)]" />
            <div className="absolute inset-0 -z-10 opacity-[0.3] [background-image:linear-gradient(rgba(196,169,255,.07)_1px,transparent_1px),linear-gradient(90deg,rgba(196,169,255,.07)_1px,transparent_1px)] [background-size:46px_46px] [mask-image:radial-gradient(70%_70%_at_50%_40%,#000,transparent)]" />
            <div className="absolute -left-16 top-1/2 -z-10 h-56 w-56 -translate-y-1/2 rounded-full bg-violet-500/20 blur-[70px]" />
            <div className="absolute -right-10 top-0 -z-10 h-56 w-56 rounded-full bg-violet-400/15 blur-[70px]" />

            <Sparkle size={13} className="mx-auto mb-5 text-violet-300/70" />

            <p className="section-label justify-center text-[11px] tracking-[0.3em]">{cta.label}</p>

            <h2 className="mt-4 font-display text-[clamp(1.5rem,3vw,2.1rem)] font-bold tracking-[-0.025em]">
              {cta.title} <span className="gradient-text">{cta.highlight}</span>
            </h2>

            <p className="mx-auto mt-4 max-w-[560px] text-[14.5px] leading-[1.8] text-violet-100/45">
              {cta.subtitle}
            </p>

            <a href={cta.button.href} className="btn btn-primary mt-8">
              {cta.button.label}
              <ArrowUpRight size={15} strokeWidth={2.4} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
