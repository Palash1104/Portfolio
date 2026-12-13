import { useState } from "react";
import Section from "./Section";
import { technologies, techGroups } from "../data/content";

// The logos, with a row of pills that filters them by group.
const Stack = () => {
  const [filter, setFilter] = useState("All");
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
      <div
        role="group"
        aria-label="Filter the stack"
        className="mt-9 inline-flex flex-wrap gap-1.5 rounded-[26px] border border-white/[0.08] bg-panel p-1.5 sm:rounded-full"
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
                  ? "min-h-[40px] rounded-full border-0 bg-white px-4 text-sm font-bold text-panel"
                  : "mn-pill min-h-[40px] rounded-full border-0 bg-transparent px-4 text-sm font-semibold text-[#d4d4d8]"
              }
            >
              {group}
            </button>
          );
        })}
      </div>

      <ul className="mt-6 grid list-none gap-3 p-0 [grid-template-columns:repeat(auto-fill,minmax(min(100%,200px),1fr))]">
        {shown.map((t) => (
          <li
            key={t.name}
            className="mn-card flex items-center gap-3.5 rounded-[18px] border border-white/[0.07] bg-white/[0.035] p-3.5"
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
              <span className="block text-[15px] font-bold text-white">
                {t.name}
              </span>
              <span className="mt-0.5 block text-[12.5px] text-faint">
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
