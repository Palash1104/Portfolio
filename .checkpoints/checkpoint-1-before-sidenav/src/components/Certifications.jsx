import Section from "./Section";
import { certifications } from "../data/content";

const Badge = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" className="flex-none">
    <path
      d="M12 2.5l2.1 1.6 2.6-.2.9 2.5 2.2 1.4-.6 2.6 1.1 2.4-1.9 1.8-.3 2.6-2.6.5-1.6 2.1-2.4-1.1-2.4 1.1-1.6-2.1-2.6-.5-.3-2.6-1.9-1.8 1.1-2.4-.6-2.6 2.2-1.4.9-2.5 2.6.2z"
      fill="none"
      stroke="#ff8ca9"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M8.5 12.2l2.3 2.3 4.7-4.8"
      fill="none"
      stroke="#ff8ca9"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Certifications = () => (
  <Section
    id="certifications"
    eyebrow="Certifications"
    heading="Courses and badges"
    headingSize="clamp(42px, 5vw, 64px)"
  >
    <ul className="mt-9 list-none overflow-hidden rounded-[26px] border border-white/[0.07] bg-panel p-0">
      {certifications.map((c, i) => (
        <li
          key={c.title}
          className={`mn-row flex flex-wrap items-center gap-x-4 gap-y-2 px-[26px] py-[22px] ${
            i < certifications.length - 1 ? "border-b border-white/[0.07]" : ""
          }`}
        >
          <Badge />
          <span className="flex-[1_1_280px] text-[17px] font-semibold text-white">
            {c.title}
          </span>
          <span className="text-sm text-faint">{c.issuer}</span>
        </li>
      ))}
    </ul>
  </Section>
);

export default Certifications;
