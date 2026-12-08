import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Download } from "lucide-react";
import { profile } from "../data/content";
import { Sparkle } from "./ui";

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function Hero() {
  const [photoStep, setPhotoStep] = useState(0);
  const sources = [profile.photo, profile.photoFallback].filter(Boolean);
  const photoSrc = sources[photoStep];
  const initials = profile.name
    .split(" ")
    .filter(Boolean)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <section id="home" className="relative overflow-hidden pt-[112px] lg:pt-[126px]">
      {/* ambient glow behind the whole hero */}
      <div className="pointer-events-none absolute -right-40 -top-24 h-[560px] w-[560px] rounded-full bg-violet-600/20 blur-[120px]" />
      <div className="pointer-events-none absolute -left-40 top-40 h-[420px] w-[420px] rounded-full bg-violet-800/20 blur-[120px]" />

      <div className="shell grid items-center gap-12 pb-14 lg:grid-cols-[1.04fr_0.96fr] lg:gap-10 lg:pb-20">
        {/* ---------------- Copy ---------------- */}
        <div className="relative z-10 max-w-[560px]">
          <motion.h1
            {...fade(0.08)}
            className="font-display text-[clamp(1.95rem,3.3vw,2.65rem)] font-bold leading-[1.08] tracking-[-0.035em]"
          >
            <span className="block text-[0.74em] font-semibold tracking-[-0.02em] text-violet-200/90">
              I&apos;m <span className="gradient-text">{profile.name}</span>,
            </span>
            <span className="mt-1.5 block text-violet-50/90">{profile.heroTitle}</span>
          </motion.h1>

          <motion.p
            {...fade(0.18)}
            className="mt-6 max-w-[440px] text-[15px] leading-[1.8] text-violet-200/55"
          >
            {profile.tagline}
          </motion.p>

          <motion.div {...fade(0.26)} className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn btn-primary">
              Explore Projects
              <ArrowUpRight size={15} strokeWidth={2.4} />
            </a>
            <a href="#contact" className="btn btn-ghost">
              Contact Me
            </a>
            {profile.resumeUrl ? (
              <a
                href={profile.resumeUrl}
                download={profile.resumeFileName || ""}
                className="btn btn-ghost w-full sm:w-auto"
              >
                <Download size={15} strokeWidth={2.4} />
                Download Resume
              </a>
            ) : null}
          </motion.div>

          <motion.div {...fade(0.34)} className="mt-11 flex items-center gap-3">
            <span className="h-px w-11 bg-gradient-to-r from-transparent to-violet-300/90" />
            <span className="text-[11px] font-medium uppercase tracking-[0.34em] text-violet-200/50">
              {profile.heroLabel}
            </span>
          </motion.div>
        </div>

        {/* ---------------- Visual ---------------- */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[470px]"
        >
          <div className="hero-stage aspect-[4/5] w-full">
            <div className="hero-stage__halo" />
            <div className="hero-stage__beam" />
            <div className="hero-stage__ring hero-stage__ring--outer" />
            <div className="hero-stage__ring hero-stage__ring--inner" />
            <div className="hero-stage__ring" />

            {/* sparkles / particles */}
            <Sparkle size={12} className="absolute left-[14%] top-[24%] text-violet-200/70" />
            <Sparkle size={9} className="absolute right-[16%] top-[16%] text-violet-300/60" />
            <Sparkle size={7} className="absolute right-[24%] top-[58%] text-violet-200/50" />
            <span className="absolute left-[20%] top-[52%] h-1 w-1 rounded-full bg-violet-200/80 shadow-[0_0_10px_2px_rgba(196,169,255,.6)]" />
            <span className="absolute right-[12%] top-[42%] h-1.5 w-1.5 rounded-full bg-violet-300/70 shadow-[0_0_12px_3px_rgba(168,85,247,.5)]" />

            <div className="hero-stage__platform" />
            <div className="hero-stage__platform-line" />

            {photoSrc ? (
              <img
                src={photoSrc}
                alt={profile.photoAlt}
                className="hero-figure animate-float-centered"
                onError={() => setPhotoStep((s) => s + 1)}
              />
            ) : (
              <div className="hero-monogram animate-float-centered">
                <span>{initials}</span>
              </div>
            )}

            {/* floating identity badge */}
            <motion.div
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="absolute right-[-4%] top-[34%] z-10 hidden w-[150px] rounded-xl border border-violet-300/20 bg-ink-800/85 px-4 py-3 shadow-[0_20px_50px_-20px_rgba(0,0,0,.9)] backdrop-blur-md sm:block"
            >
              <p className="text-[13.5px] font-semibold text-white">{profile.badge.name}</p>
              <p className="mt-0.5 text-[12px] text-violet-200/55">{profile.badge.role}</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

