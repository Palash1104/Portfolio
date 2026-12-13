import { useState } from "react";

// The strip across the top of the page. Dismissing it only lasts for the
// visit; it comes back on the next load.
const Banner = () => {
  const [open, setOpen] = useState(true);
  if (!open) return null;

  return (
    <div className="relative bg-[#2a0f18] px-[52px] py-2.5 text-center text-[13.5px] leading-[1.45] text-[#f6d5de]">
      <span>
        Open to internships.{" "}
        <a
          href="#contact"
          className="font-bold text-accent underline underline-offset-[3px]"
        >
          Email me
        </a>{" "}
        or see what I&apos;ve{" "}
        <a
          href="#work"
          className="font-bold text-accent underline underline-offset-[3px]"
        >
          built
        </a>
        .
      </span>
      <button
        type="button"
        onClick={() => setOpen(false)}
        aria-label="Dismiss announcement"
        className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border-0 bg-transparent text-[#f6d5de]"
      >
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
          <path
            d="M6 6l12 12M18 6L6 18"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      </button>
    </div>
  );
};

export default Banner;
