import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { profile } from "../data/content";
import { useActiveSection } from "./ui";

const LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About Me" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact Me" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(["home", "about", "projects", "contact"]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? "border-b border-violet-400/10 bg-ink-950/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="shell flex h-[78px] items-center justify-between">
        {/* Logo */}
        <a
          href="#home"
          className="group flex flex-col items-center gap-1"
        >
          <span className="relative grid h-10 w-10 place-items-center rounded-full bg-gradient-to-b from-violet-400 to-violet-600 font-display text-[16px] font-bold text-white shadow-[0_0_24px_-4px_rgba(168,85,247,.9)] ring-1 ring-white/25 transition-transform duration-300 group-hover:scale-105">
            {profile.logoLetter}
          </span>
          <span className="text-[11.5px] font-medium tracking-[0.06em] text-violet-100/80">
            {profile.firstName}
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-2 md:flex">
          {LINKS.map((link) => {
            const isActive = active === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`relative rounded-full px-4 py-2 text-[14px] font-medium transition-colors duration-300 ${
                  isActive ? "text-white" : "text-violet-100/65 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-violet-400 to-violet-600 shadow-[0_8px_24px_-8px_rgba(168,85,247,.9)]"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="grid h-10 w-10 place-items-center rounded-xl border border-violet-400/20 bg-white/[0.03] text-violet-100 md:hidden"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-[78px] z-40 h-[calc(100dvh-78px)] overflow-y-auto border-t border-violet-400/10 bg-ink-950/95 backdrop-blur-xl md:hidden"
          >
            <div className="shell flex flex-col gap-1 py-5">
              {LINKS.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setOpen(false)}
                  className={`rounded-xl px-4 py-3.5 text-[16px] font-medium transition-colors ${
                    active === link.id
                      ? "bg-violet-500/15 text-white"
                      : "text-violet-100/70 hover:bg-white/[0.04] hover:text-white"
                  }`}
                >
                  {link.label}
                </a>
              ))}

              <div className="mt-6 border-t border-violet-400/10 pt-6">
                <p className="px-4 text-[10.5px] uppercase tracking-[0.28em] text-violet-200/30">
                  Get in touch
                </p>
                <a
                  href={`mailto:${profile.email}`}
                  onClick={() => setOpen(false)}
                  className="mt-2 block px-4 py-2 text-[14px] font-medium text-violet-100/80"
                >
                  {profile.email}
                </a>
                <div className="mt-3 flex gap-2 px-4">
                  {profile.socials.github ? (
                    <a
                      href={profile.socials.github}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="rounded-lg border border-violet-400/20 bg-white/[0.03] px-3 py-2 text-[12px] text-violet-100/70"
                    >
                      GitHub
                    </a>
                  ) : null}
                  {profile.socials.linkedin ? (
                    <a
                      href={profile.socials.linkedin}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="rounded-lg border border-violet-400/20 bg-white/[0.03] px-3 py-2 text-[12px] text-violet-100/70"
                    >
                      LinkedIn
                    </a>
                  ) : null}
                  {profile.socials.twitter ? (
                    <a
                      href={profile.socials.twitter}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="rounded-lg border border-violet-400/20 bg-white/[0.03] px-3 py-2 text-[12px] text-violet-100/70"
                    >
                      X
                    </a>
                  ) : null}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
