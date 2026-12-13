import BlackHole from "./BlackHole";
import github from "../assets/tech/github.svg";
import { profile } from "../data/content";

const Hero = () => (
  <section
    id="top"
    className="mx-auto w-full max-w-[1200px] px-4 pt-16 text-center sm:px-6 md:pt-24 lg:px-10 lg:pt-28"
  >
    <h1
      className="m-0 font-display font-extrabold leading-[0.94] tracking-[-0.05em] text-white"
      style={{ fontSize: "clamp(64px, 10.5vw, 156px)" }}
    >
      <span className="mn-wave">hi,</span> palash here.
    </h1>

    <p className="mx-auto mt-7 max-w-[560px] text-[19px] font-medium leading-[1.5] text-[#d4d4d8]">
      {profile.intro}
    </p>

    <div className="mt-8 flex flex-wrap justify-center gap-3">
      <a
        className="mn-btn mn-btn-light inline-flex min-h-[52px] items-center gap-2.5 rounded-full bg-white pl-[18px] pr-6 text-[16px] font-bold text-panel"
        href="#work"
      >
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <path
            d="M12 2l2.4 1.8 3-.2.9 2.9 2.5 1.7-.9 2.8.9 2.8-2.5 1.7-.9 2.9-3-.2L12 22l-2.4-1.8-3 .2-.9-2.9-2.5-1.7.9-2.8-.9-2.8 2.5-1.7.9-2.9 3 .2z"
            fill="#ff8ca9"
          />
          <path
            d="M8.5 12.3l2.3 2.3 4.7-4.8"
            fill="none"
            stroke="#0b0b0d"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span>See my work</span>
      </a>

      <a
        className="mn-btn mn-btn-glass inline-flex min-h-[52px] items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.08] px-6 text-[16px] font-semibold text-white"
        href={profile.github}
        target="_blank"
        rel="noopener noreferrer"
      >
        <img src={github} alt="" className="h-[18px] w-[18px]" />
        <span>GitHub</span>
      </a>
    </div>

    <BlackHole className="-mx-4 mt-2 sm:-mx-6 lg:-mx-10 lg:mt-7" />

    <p
      className="text-[13px] text-[#5c5c66]"
      style={{ marginTop: "clamp(-24px, -2vw, -8px)" }}
    >
      Move to tilt. Press and hold to feed it.
    </p>
  </section>
);

export default Hero;
