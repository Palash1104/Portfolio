import Section from "./Section";
import { featuredProjects, otherProjects } from "../data/content";

const Tags = ({ tags, small }) => (
  <ul
    className={`mt-auto flex list-none flex-wrap p-0 ${
      small ? "gap-1.5 pt-1" : "gap-2 pt-1.5"
    }`}
  >
    {tags.map((tag) => (
      <li
        key={tag}
        className={`rounded-full bg-white/[0.06] text-[#d4d4d8] ${
          small ? "px-2.5 py-1 text-xs" : "px-[11px] py-[5px] text-[12.5px]"
        }`}
      >
        {tag}
      </li>
    ))}
  </ul>
);

const Icon = ({ path, color, size }) => (
  <div
    className="flex items-center justify-center"
    style={{
      width: size,
      height: size,
      borderRadius: size / 3.5,
      background: color,
    }}
  >
    <svg
      viewBox="0 0 24 24"
      width={size / 2}
      height={size / 2}
      aria-hidden="true"
    >
      <path
        d={path}
        fill="none"
        stroke="#ffffff"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </div>
);

const Work = () => (
  <Section
    id="work"
    eyebrow="Selected work"
    heading="Things I've built."
    lead="Six projects across markets, quantum computing, healthcare and the web."
  >
    <div className="mt-12 grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(min(100%,440px),1fr))]">
      {featuredProjects.map((p) => (
        <article
          key={p.title}
          className="mn-card flex flex-col gap-[18px] rounded-[30px] border border-white/[0.08] bg-panel p-6 sm:p-8 lg:p-9"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Icon path={p.icon} color={p.color} size={52} />
            <span className="rounded-full border border-white/[0.08] bg-white/[0.05] px-3 py-1.5 text-[12.5px] font-bold text-accent">
              {p.badge}
            </span>
          </div>
          <h3
            className="mt-1.5 font-display font-extrabold leading-none tracking-[-0.035em] text-white"
            style={{ fontSize: "clamp(32px, 3.4vw, 44px)" }}
          >
            {p.title}
          </h3>
          <p className="m-0 text-[16px] leading-[1.6] text-muted">{p.desc}</p>
          <Tags tags={p.tags} />
        </article>
      ))}
    </div>

    <div className="mt-4 grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr))]">
      {otherProjects.map((p) => (
        <article
          key={p.title}
          className="mn-card flex flex-col gap-3.5 rounded-[22px] border border-white/[0.07] bg-white/[0.035] p-6"
        >
          <Icon path={p.icon} color={p.color} size={44} />
          <h3 className="mt-1 text-[19px] font-bold tracking-[-0.01em] text-white">
            {p.title}
          </h3>
          <p className="m-0 text-[14.5px] leading-[1.6] text-muted">{p.desc}</p>
          <Tags tags={p.tags} small />
        </article>
      ))}
    </div>
  </Section>
);

export default Work;
