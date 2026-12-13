import linkedin from "../assets/tech/linkedin.svg";
import { profile } from "../data/content";

const Contact = () => (
  <section
    id="contact"
    className="mx-auto w-full max-w-[1200px] px-4 pt-24 sm:px-6 md:pt-32 lg:px-10 lg:pt-40"
    style={{ scrollMarginTop: "70px" }}
  >
    <div
      className="rounded-[34px] border border-white/[0.08] px-5 py-10 text-center sm:px-8 sm:py-16 lg:px-12 lg:py-[88px]"
      style={{
        background:
          "radial-gradient(80% 120% at 50% 0%, #17171b 0%, #0b0b0d 60%)",
      }}
    >
      <h2
        className="m-0 font-display font-extrabold leading-none tracking-[-0.04em] text-white"
        style={{ fontSize: "clamp(38px, 5vw, 64px)" }}
      >
        Have a role or a project in mind?
      </h2>
      <p className="mx-auto mt-4 max-w-[480px] text-[17px] leading-[1.55] text-muted">
        I&apos;m open to internships. Email is the quickest way to reach me.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <a
          className="mn-btn mn-btn-light inline-flex min-h-[52px] items-center gap-2.5 rounded-full bg-white px-6 text-[16px] font-bold text-panel"
          href={profile.emailLink}
          target="_blank"
          rel="noopener noreferrer"
        >
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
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
          <span>Email me</span>
        </a>
        <a
          className="mn-btn mn-btn-glass inline-flex min-h-[52px] items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.08] px-6 text-[16px] font-semibold text-white"
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src={linkedin} alt="" className="h-[18px] w-[18px]" />
          <span>LinkedIn</span>
        </a>
      </div>
    </div>
  </section>
);

export default Contact;
