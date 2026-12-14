import { useEffect, useRef, useState } from "react";

// Sections in page order. The rail lists every one the reader has reached.
const sections = [
  { id: "top", label: "Top" },
  { id: "work", label: "Work" },
  { id: "stack", label: "Stack" },
  { id: "experience", label: "Experience" },
  { id: "recognition", label: "Awards" },
  { id: "certifications", label: "Certifications" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

// How far down the screen a section's top edge must be to count as reached,
// and where the "you are here" line sits, both as a share of the viewport.
const REACHED_AT = 0.6;
const CURRENT_AT = 0.4;

// Fixed to the right edge. Hidden on the landing section; after that each
// section appears as it is scrolled to, and stays so you can jump back.
const SideNav = () => {
  const [reached, setReached] = useState(0);
  const [current, setCurrent] = useState(0);
  const delays = useRef({});
  const reachedRef = useRef(0);

  useEffect(() => {
    let frame = 0;

    const measure = () => {
      frame = 0;
      const vh = window.innerHeight;
      let nextReached = 0;
      let nextCurrent = 0;

      sections.forEach((s, i) => {
        const el = document.getElementById(s.id);
        if (!el) return;
        const top = el.getBoundingClientRect().top;
        if (top <= vh * REACHED_AT) nextReached = i;
        if (top <= vh * CURRENT_AT) nextCurrent = i;
      });

      // Reached only ever grows. Items revealed in the same step are
      // staggered so they arrive one after another.
      if (nextReached > reachedRef.current) {
        for (let i = reachedRef.current + 1; i <= nextReached; i += 1) {
          delays.current[i] = (i - reachedRef.current - 1) * 90;
        }
        reachedRef.current = nextReached;
        setReached(nextReached);
      }
      setCurrent(nextCurrent);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // Nothing to show until the reader has left the landing section.
  if (reached === 0) return null;

  return (
    <nav
      aria-label="Sections you have visited"
      className="pointer-events-none fixed right-0 top-1/2 z-20 -translate-y-1/2 pr-0 xl:pr-4"
    >
      <ul className="m-0 flex list-none flex-col items-end gap-1 p-0">
        {sections.slice(0, reached + 1).map((s, i) => {
          const active = i === current;
          return (
            <li
              key={s.id}
              className="mn-sidenav-item pointer-events-auto"
              style={{ animationDelay: `${delays.current[i] || 0}ms` }}
            >
              <a
                href={`#${s.id}`}
                aria-label={s.label}
                aria-current={active ? "location" : undefined}
                className={`mn-sidenav-link group flex h-7 w-5 items-center justify-center gap-2.5 rounded-full text-[13px] font-semibold xl:h-[34px] xl:w-auto xl:justify-end xl:border xl:px-3.5 ${
                  active
                    ? "text-white xl:border-accent/50 xl:bg-black/70"
                    : "text-muted xl:border-white/10 xl:bg-black/55"
                }`}
              >
                <span className="hidden xl:inline">{s.label}</span>
                <span
                  aria-hidden="true"
                  className={`block h-2 w-2 flex-none rounded-full transition-all duration-200 ${
                    active
                      ? "scale-125 bg-accent shadow-[0_0_12px_#ff8ca9]"
                      : "bg-white/35 group-hover:bg-accent"
                  }`}
                />
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default SideNav;
