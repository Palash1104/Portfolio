import Section from "./Section";
import { featuredAwards, otherAwards } from "../data/content";

const Recognition = () => (
  <Section
    id="recognition"
    eyebrow="Recognition"
    heading="Competitions and awards."
  >
    <div className="mt-12 grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(min(100%,440px),1fr))]">
      {featuredAwards.map((a) => (
        <article
          key={a.title}
          className="mn-card rounded-[30px] border border-white/[0.08] bg-panel p-6 sm:p-8 lg:p-9"
        >
          <p className="m-0 font-display text-[40px] font-extrabold leading-none tracking-[-0.045em] text-accent sm:text-[52px] lg:text-[64px]">
            {a.headline}
          </p>
          <h3 className="mt-[18px] text-[20px] font-bold text-white">
            {a.title}
          </h3>
          <p className="mt-2 text-[15.5px] leading-[1.6] text-muted">{a.desc}</p>
        </article>
      ))}
    </div>

    <div className="mt-4 grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr))]">
      {otherAwards.map((a) => (
        <article
          key={a.title}
          className="mn-card rounded-[22px] border border-white/[0.07] bg-white/[0.035] p-[26px]"
        >
          <p className="m-0 font-display text-[48px] font-extrabold leading-none tracking-[-0.04em] text-white">
            {a.headline}
          </p>
          <h3 className="mt-3.5 text-[17px] font-bold text-white">{a.title}</h3>
          <p className="mt-1.5 text-[14.5px] leading-[1.55] text-muted">
            {a.desc}
          </p>
        </article>
      ))}
    </div>
  </Section>
);

export default Recognition;
