import Section from "./Section";
import profilePhoto from "../assets/profile2.jpg";
import { about, profile } from "../data/content";

const Value = ({ value }) => {
  if (typeof value === "string") return value;
  return (
    <>
      {value.before}
      <a
        href={value.href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-accent underline underline-offset-[3px]"
      >
        {value.linkText}
      </a>
      {value.after}
    </>
  );
};

const About = () => (
  <Section
    id="about"
    eyebrow={about.eyebrow}
    heading={about.heading}
    headingSize="clamp(44px, 6vw, 84px)"
  >
    <div className="mt-[52px] flex flex-wrap items-start gap-8 lg:gap-14">
      <figure
        className="mn-polaroid mx-auto mt-2 flex-[0_1_320px] rounded-[26px] bg-[#f4f4f5] px-3 pb-[18px] pt-3"
        style={{
          boxShadow:
            "0 30px 60px -20px rgba(0,0,0,0.7), 0 0 50px -10px rgba(244,114,182,0.25)",
        }}
      >
        <img
          src={profilePhoto}
          alt={`${profile.name} outdoors`}
          className="block w-full rounded-[18px] object-cover"
          style={{ aspectRatio: "1 / 1" }}
        />
      </figure>

      <div className="min-w-0 flex-[999_1_480px]">
        <p
          className="m-0 max-w-[680px] leading-[1.55] text-[#e4e4e7]"
          style={{ fontSize: "clamp(19px, 2vw, 22px)" }}
        >
          {about.bio}
        </p>

        <dl className="mt-7 overflow-hidden rounded-[26px] border border-white/[0.07] bg-panel">
          {about.rows.map((row, i) => (
            <div
              key={row.label}
              className={`mn-row flex flex-wrap gap-x-5 gap-y-1 px-6 py-[17px] ${
                i < about.rows.length - 1
                  ? "border-b border-white/[0.07]"
                  : ""
              }`}
            >
              <dt className="flex-[0_0_170px] text-sm text-faint">
                {row.label}
              </dt>
              <dd className="m-0 flex-[1_1_240px] text-[16px] text-white">
                <Value value={row.value} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  </Section>
);

export default About;
