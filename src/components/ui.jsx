import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight, Github, Linkedin, Mail, Phone } from "lucide-react";

/* ------------------------------------------------------------------
   Scroll reveal
------------------------------------------------------------------ */
export function Reveal({ children, delay = 0, y = 26, className = "", as = "div" }) {
  const Tag = motion[as] || motion.div;
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  );
}

/* ------------------------------------------------------------------
   Section heading
------------------------------------------------------------------ */
export function SectionHeading({ label, title, highlight, subtitle, align = "center" }) {
  const centered = align === "center";

  return (
    <div className={centered ? "flex flex-col items-center text-center" : "flex flex-col items-start"}>
      {label ? (
        <Reveal>
          <span className="section-label">{label}</span>
        </Reveal>
      ) : null}

      <Reveal delay={0.06}>
        <h2 className="mt-5 text-[clamp(1.85rem,4vw,3rem)] font-bold leading-[1.06] tracking-[-0.025em]">
          {title} {highlight ? <span className="gradient-text">{highlight}</span> : null}
        </h2>
      </Reveal>

      {subtitle ? (
        <Reveal delay={0.12}>
          <p
            className={`mt-5 max-w-[660px] text-[15.5px] leading-[1.75] text-violet-200/50 ${
              centered ? "mx-auto" : ""
            }`}
          >
            {subtitle}
          </p>
        </Reveal>
      ) : null}

      <Reveal delay={0.18}>
        <div className={`glow-divider mt-7 ${centered ? "mx-auto" : ""}`} />
      </Reveal>
    </div>
  );
}

/* ------------------------------------------------------------------
   Small pieces
------------------------------------------------------------------ */
export function Chip({ children }) {
  return <span className="chip">{children}</span>;
}

export function Sparkle({ className = "", size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 2.5c.55 4.9 3.1 7.45 8 8-4.9.55-7.45 3.1-8 8-.55-4.9-3.1-7.45-8-8 4.9-.55 7.45-3.1 8-8Z"
        fill="currentColor"
      />
      <path
        d="M19.5 2.2c.2 1.7 1.1 2.6 2.8 2.8-1.7.2-2.6 1.1-2.8 2.8-.2-1.7-1.1-2.6-2.8-2.8 1.7-.2 2.6-1.1 2.8-2.8Z"
        fill="currentColor"
        opacity=".6"
      />
    </svg>
  );
}

export function Divider() {
  return (
    <div className="flex justify-center py-2" aria-hidden="true">
      <Sparkle size={15} className="text-violet-400/45" />
    </div>
  );
}

export function Arrow({ size = 15 }) {
  return <ArrowUpRight size={size} strokeWidth={2.2} />;
}

/* ------------------------------------------------------------------
   Social icons (X needs a custom glyph)
------------------------------------------------------------------ */
export function XIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.9 2.1h3.4l-7.4 8.5 8.7 11.3h-6.8l-5.3-6.9-6.1 6.9H1.9l7.9-9.1L1.4 2.1h7l4.8 6.3 5.7-6.3Zm-1.2 17.8h1.9L6.4 4H4.4l13.3 15.9Z" />
    </svg>
  );
}

export function SocialIcon({ name, size = 18 }) {
  const props = { size, strokeWidth: 1.7 };
  if (name === "github") return <Github {...props} />;
  if (name === "linkedin") return <Linkedin {...props} />;
  if (name === "phone") return <Phone {...props} />;
  if (name === "twitter") return <XIcon size={size - 1} />;
  return <Mail {...props} />;
}

/* ------------------------------------------------------------------
   Custom cursor — a small mouse glyph that trails the pointer.
   Position is driven by motion values (no React state), and hover /
   press / visibility are toggled straight on the DOM so moving the
   mouse never re-renders the component tree.
------------------------------------------------------------------ */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const wrapRef = useRef(null);
  const rafRef = useRef(0);
  const posRef = useRef({ x: -100, y: -100 });
  const hoverRef = useRef(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 900, damping: 60, mass: 0.35 });
  const sy = useSpring(y, { stiffness: 900, damping: 60, mass: 0.35 });

  const gx = useSpring(x, { stiffness: 180, damping: 26, mass: 0.6 });
  const gy = useSpring(y, { stiffness: 180, damping: 26, mass: 0.6 });

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    setEnabled(true);
    document.body.classList.add("has-custom-cursor");

    const setAttr = (name, value) => {
      const el = wrapRef.current;
      if (el && el.getAttribute(name) !== value) el.setAttribute(name, value);
    };

    // write the pointer position at most once per animation frame
    const flush = () => {
      rafRef.current = 0;
      x.set(posRef.current.x);
      y.set(posRef.current.y);
    };

    const move = (e) => {
      posRef.current.x = e.clientX;
      posRef.current.y = e.clientY;
      setAttr("data-visible", "true");
      if (!rafRef.current) rafRef.current = requestAnimationFrame(flush);
    };

    const over = (e) => {
      const hovering = Boolean(
        e.target?.closest?.(
          "a, button, [role='button'], [data-cursor='hover'], input, textarea, select, label"
        )
      );
      if (hovering !== hoverRef.current) {
        hoverRef.current = hovering;
        setAttr("data-hover", String(hovering));
      }
    };

    const hide = () => setAttr("data-visible", "false");
    const out = (e) => {
      if (!e.relatedTarget) hide();
    };
    const down = () => setAttr("data-pressed", "true");
    const up = () => setAttr("data-pressed", "false");

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    window.addEventListener("pointerdown", down, { passive: true });
    window.addEventListener("pointerup", up, { passive: true });
    window.addEventListener("pointercancel", up, { passive: true });
    window.addEventListener("pointerout", out, { passive: true });
    window.addEventListener("blur", hide);
    document.addEventListener("mouseleave", hide);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
      document.body.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      window.removeEventListener("pointerout", out);
      window.removeEventListener("blur", hide);
      document.removeEventListener("mouseleave", hide);
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <div
      ref={wrapRef}
      className="custom-cursor pointer-events-none fixed inset-0 z-[100] hidden md:block"
      data-visible="false"
      data-hover="false"
      data-pressed="false"
      aria-hidden="true"
    >
      {/* soft glow that lags behind */}
      <motion.div
        className="custom-cursor__glow absolute left-0 top-0 h-14 w-14 rounded-full"
        style={{ x: gx, y: gy, translateX: "-50%", translateY: "-50%" }}
      />

      {/* the mouse glyph */}
      <motion.div
        className="custom-cursor__layer absolute left-0 top-0"
        style={{ x: sx, y: sy }}
      >
        <div className="custom-cursor__glyph">
          <svg width="19" height="28" viewBox="0 0 19 28" fill="none">
            <rect
              x="1.1"
              y="1.1"
              width="16.8"
              height="25.8"
              rx="8.4"
              stroke="currentColor"
              strokeWidth="1.3"
              fill="rgba(12,7,22,.55)"
              style={{ filter: "drop-shadow(0 0 6px rgba(168,85,247,.65))" }}
            />
            <path
              d="M9.5 6.2v4.6"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------
   Tiny hook: which section is in view (for nav highlighting)
------------------------------------------------------------------ */
export function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);
  const ref = useRef(ids);

  useEffect(() => {
    ref.current = ids;
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-38% 0px -52% 0px", threshold: [0, 0.25, 0.6, 1] }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [ids]);

  return active;
}
