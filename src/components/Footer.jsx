import { socialLinks, profile } from "../data/content";

const Footer = () => (
  <footer className="mx-auto w-full max-w-[1200px] px-4 pb-7 pt-20 sm:px-6 lg:px-10 lg:pt-28">
    <div className="flex justify-center gap-3">
      {socialLinks.map((s) => (
        <a
          key={s.label}
          href={s.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={s.label}
          className="mn-btn mn-btn-glass flex h-[46px] w-[46px] items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.06]"
        >
          <img src={s.img} alt="" className="h-[18px] w-[18px]" />
        </a>
      ))}
      <a
        href={profile.emailLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Email"
        className="mn-btn mn-btn-glass flex h-[46px] w-[46px] items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.06] text-white"
      >
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <path
            d="M4 6h16v12H4z"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M4 7l8 6 8-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </a>
    </div>

    {/* The name, oversized and fading out into the page. */}
    <div
      aria-hidden="true"
      className="mt-7 overflow-hidden text-center"
      style={{ height: "clamp(84px, 17vw, 250px)" }}
    >
      <span
        className="inline-block font-display font-extrabold leading-[0.8] tracking-[-0.06em] text-transparent"
        style={{
          fontSize: "clamp(130px, 27vw, 400px)",
          backgroundImage:
            "linear-gradient(180deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0) 82%)",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
        }}
      >
        {profile.shortName}
      </span>
    </div>

    <div className="flex flex-wrap justify-between gap-3 pt-[18px] text-[13.5px] text-faint">
      <span>© 2026 {profile.name}</span>
      <span className="flex gap-5">
        <a href="#work">Work</a>
        <a href="#stack">Stack</a>
        <a href="#contact">Contact</a>
      </span>
    </div>
  </footer>
);

export default Footer;
