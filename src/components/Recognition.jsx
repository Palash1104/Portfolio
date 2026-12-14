import Section from "./Section";
import { featuredAwards, otherAwards } from "../data/content";

// Two large cards for the headline awards, then the smaller ones. On phones
// everything stacks, and the smaller awards become compact rows (result on
// the left, details on the right) so the section stays short.
const Recognition = () => (
  <Section
    id="recognition"
    eyebrow="Recognition"
    heading="Competitions and awards."
  >
    <div className="mt-10 grid gap-3 sm:mt-12 sm:gap-4 sm:[grid-template-columns:repeat(auto-fit,minmax(min(100%,440px),1fr))]">
      {featuredAwards.map((a) => (
        <article
          key={a.title}
          className="mn-card rounded-[26px] border border-white/[0.08] bg-panel p-5 sm:rounded-[30px] sm:p-8 lg:p-9"
        >
          <p className="m-0 font-display text-[36px] font-extrabold leading-none tracking-[-0.045em] text-accent sm:text-[52px] lg:text-[64px]">
            {a.headline}
          </p>
          <h3 className="mt-3.5 text-[18px] font-bold text-white sm:mt-[18px] sm:text-[20px]">
            {a.title}
          </h3>
          <p className="mt-1.5 text-[14.5px] leading-[1.55] text-muted sm:mt-2 sm:text-[15.5px] sm:leading-[1.6]">
            {a.desc}
          </p>
        </article>
      ))}
    </div>

    <div className="mt-3 grid gap-3 sm:mt-4 sm:gap-4 sm:[grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr))]">
      {otherAwards.map((a) => (
        <article
          key={a.title}
          className="mn-card flex items-center gap-4 rounded-[20px] border border-white/[0.07] bg-white/[0.035] px-4 py-3.5 sm:block sm:rounded-[22px] sm:p-[26px]"
        >
          <p className="m-0 w-[68px] flex-none font-display text-[30px] font-extrabold leading-none tracking-[-0.04em] text-white sm:w-auto sm:text-[48px]">
            {a.headline}
          </p>
          <div className="min-w-0">
            <h3 className="m-0 text-[16px] font-bold text-white sm:mt-3.5 sm:text-[17px]">
              {a.title}
            </h3>
            <p className="mt-1 text-[13.5px] leading-[1.5] text-muted sm:mt-1.5 sm:text-[14.5px] sm:leading-[1.55]">
              {a.desc}
            </p>
          </div>
        </article>
      ))}
    </div>
  </Section>
);

export default Recognition;
