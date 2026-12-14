import { useEffect, useRef, useState } from "react";
import Section from "./Section";
import { technologies, techGroups } from "../data/content";

// The logos, with a row of pills that filters them by group.
const Stack = () => {
  const [filter, setFilter] = useState("All");
  const row = useRef(null);

  // On phones the filters scroll sideways.
  useEffect(() => {
    const el = row.current;
    if (!el) return undefined;
    // Phones only: nudge the button padding so the button at the right edge
    // is cut about in half, which reads as "there is more".
    const tune = () => {
      if (window.innerWidth >= 640 || el.scrollLeft > 0) return;
      const buttons = [...el.querySelectorAll("button")];
      const edge = el.getBoundingClientRect().right;
      let best = 16;
      let bestGap = Infinity;
      for (let px = 12; px <= 24; px += 1) {
        el.style.setProperty("--chip-px", `${px}px`);
        const cut = buttons
          .map((b) => b.getBoundingClientRect())
          .find((r) => r.left < edge && r.right > edge);
        if (!cut) continue;
        const gap = Math.abs((edge - cut.left) / (cut.right - cut.left) - 0.5);
        if (gap < bestGap) {
          bestGap = gap;
          best = px;
        }
      }
      el.style.setProperty("--chip-px", `${best}px`);
    };
    tune();
    const onResize = () => {
      tune();
    };
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
    };
  }, []);
  const shown =
    filter === "All"
      ? technologies
      : technologies.filter((t) => t.group === filter);

  return (
    <Section
      id="stack"
      eyebrow="Stack"
      heading="Tools I reach for."
      lead="The languages, frameworks and services behind my projects. Pick a group to filter."
    >
      <div className="relative -mx-4 mt-9 sm:mx-0">
        <div
          ref={row}
          role="group"
          aria-label="Filter the stack"
          className="mn-scrollrow flex gap-1.5 overflow-x-auto px-4 pb-1 sm:inline-flex sm:flex-wrap sm:overflow-visible sm:rounded-full sm:border sm:border-white/[0.08] sm:bg-panel sm:p-1.5"
        >
          {techGroups.map((group) => {
            const active = filter === group;
            return (
              <button
                key={group}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(group)}
                className={
                  active
                    ? "min-h-[40px] flex-none whitespace-nowrap rounded-full border-0 bg-white px-[var(--chip-px,16px)] text-sm font-bold text-panel"
                    : "mn-pill min-h-[40px] flex-none whitespace-nowrap rounded-full border border-white/[0.08] bg-panel px-[var(--chip-px,16px)] text-sm font-semibold text-[#d4d4d8] sm:border-0 sm:bg-transparent"
                }
              >
                {group}
              </button>
            );
          })}
        </div>
      </div>

      <ul className="mt-6 grid list-none grid-cols-3 gap-2.5 p-0 sm:gap-3 sm:[grid-template-columns:repeat(auto-fill,minmax(min(100%,200px),1fr))]">
        {shown.map((t) => (
          <li
            key={t.name}
            className="mn-card flex flex-col items-center gap-2.5 rounded-[18px] border border-white/[0.07] bg-white/[0.035] px-2 py-3.5 text-center sm:flex-row sm:gap-3.5 sm:p-3.5 sm:text-left"
          >
            <span className="flex h-[46px] w-[46px] flex-none items-center justify-center rounded-[13px] bg-[#f4f4f5]">
              <img
                src={t.icon}
                alt=""
                className="h-7 w-7 object-contain"
                loading="lazy"
              />
            </span>
            <span className="min-w-0">
              <span className="block text-[13px] font-bold leading-tight text-white sm:text-[15px]">
                {t.name}
              </span>
              <span className="mt-0.5 block text-[11.5px] text-faint sm:text-[12.5px]">
                {t.kind}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </Section>
  );
};

export default Stack;
