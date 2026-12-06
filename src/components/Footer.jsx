import { footer, profile } from "../data/content";

export default function Footer() {
  return (
    <footer className="relative border-t border-violet-400/10">
      <div className="shell flex flex-col items-center gap-5 py-9 text-center sm:flex-row sm:justify-between sm:text-left">
        <a href="#home" className="font-display text-[19px] font-bold tracking-[-0.02em]">
          <span className="gradient-text">{profile.firstName}.</span>
        </a>

        <p className="text-[12px] text-violet-200/35">
          {footer.tagline}{" "}
          <span className="font-medium text-violet-100/70">{profile.name}</span>.
        </p>

        <p className="text-[12px] text-violet-200/35">
          © {new Date().getFullYear()} {profile.firstName}. {footer.note}
        </p>
      </div>
    </footer>
  );
}
