import { timeline } from "../data/content";

// Roles and schooling on one vertical line. Roles get a glowing accent dot,
// schools a hollow one; the connector runs from each dot to the next.
const Experience = () => (
  <section
    id="experience"
    className="mx-auto w-full max-w-[1200px] px-4 pt-24 sm:px-6 md:pt-32 lg:px-10 lg:pt-40"
    style={{ scrollMarginTop: "70px" }}
  >
    <div className="flex flex-wrap gap-8 rounded-[34px] border border-white/[0.07] bg-panel p-6 sm:p-10 lg:gap-16 lg:p-14">
      <div className="min-w-0 flex-[1_1_320px]">
        <p className="m-0 text-[12.5px] font-bold uppercase tracking-[0.16em] text-accent">
          Experience
        </p>
        <h2
          className="mt-3.5 font-display font-extrabold leading-[0.96] tracking-[-0.04em] text-white"
          style={{ fontSize: "clamp(42px, 5vw, 64px)" }}
        >
          Where I&apos;ve built and led
        </h2>
        <p className="mt-[18px] text-[17px] leading-[1.55] text-muted">
          Two roles in student tech clubs, and now quantum computing, alongside
          a B.Tech in Computer Engineering.
        </p>
      </div>

      <div className="min-w-0 flex-[1.4_1_420px] pl-[30px]">
        <ol className="m-0 flex list-none flex-col gap-3.5 p-0">
          {timeline.map((item, i) => {
            // Only the present gets the pink dot. Past roles are solid and
            // neutral, schools are hollow.
            const isCurrent = item.kind === "current";
            const isRole = item.kind === "role";
            const last = i === timeline.length - 1;
            return (
              <li
                key={item.title}
                className="relative flex flex-wrap gap-x-4 gap-y-3 rounded-[18px] border border-white/[0.06] bg-white/[0.035] px-5 py-[18px]"
              >
                {!last && (
                  <span
                    aria-hidden="true"
                    className="absolute left-[-22px] top-[39px] w-0.5"
                    style={{
                      height: "calc(100% + 2px)",
                      background:
                        i === 0
                          ? "linear-gradient(180deg, #ff8ca9, rgba(255,255,255,0.3))"
                          : i === 1
                            ? "linear-gradient(180deg, rgba(255,255,255,0.3), rgba(255,255,255,0.18))"
                            : "rgba(255,255,255,0.18)",
                    }}
                  />
                )}
                <span
                  aria-hidden="true"
                  className="absolute left-[-28px] top-[25px] box-border h-3.5 w-3.5 rounded-full"
                  style={
                    isCurrent
                      ? {
                          background: "#ff8ca9",
                          boxShadow: "0 0 0 4px #0b0b0d, 0 0 16px #ff8ca9",
                        }
                      : isRole
                        ? {
                            background: "rgba(255,255,255,0.7)",
                            boxShadow: "0 0 0 4px #0b0b0d",
                          }
                        : {
                            background: "#0b0b0d",
                            border: "2px solid rgba(255,255,255,0.55)",
                            boxShadow: "0 0 0 4px #0b0b0d",
                          }
                  }
                />
                <span
                  className={`flex h-7 w-[84px] flex-none items-center justify-center rounded-full text-[12.5px] font-extrabold ${
                    isCurrent
                      ? "bg-accent text-panel"
                      : "bg-white/10 text-white"
                  }`}
                >
                  {item.period}
                </span>
                <div className="min-w-0 flex-[1_1_220px]">
                  <p className="mt-0.5 text-[16.5px] font-bold text-white">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-[13.5px] text-faint">{item.org}</p>
                  {item.desc && (
                    <p className="mt-2 text-[14.5px] leading-[1.55] text-muted">
                      {item.desc}
                    </p>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  </section>
);

export default Experience;
