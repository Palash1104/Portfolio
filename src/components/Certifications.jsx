import Section from "./Section";
import { certifications } from "../data/content";

const Badge = () => (
  <svg
    viewBox="0 0 24 24"
    width="22"
    height="22"
    aria-hidden="true"
    className="flex-none"
  >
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
          className={
            i < certifications.length - 1 ? "border-b border-white/[0.07]" : ""
          }
        >
          <a
            href={c.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${c.title}, ${c.issuer}. ${c.action}`}
            className="mn-row mn-cert group flex flex-wrap items-center gap-x-4 gap-y-2 px-5 py-[22px] sm:px-[26px]"
          >
            <Badge />
            <span className="mn-cert-title flex-[1_1_240px] text-[17px] font-semibold text-white">
              {c.title}
            </span>
            <span className="flex w-full items-center justify-between gap-3 pl-[38px] sm:w-auto sm:pl-0">
              <span className="text-sm text-faint">{c.issuer}</span>
              <span className="mn-cert-action inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] px-3 py-1.5 text-[12.5px] font-semibold text-[#d4d4d8]">
                {c.action}
                <svg
                  viewBox="0 0 24 24"
                  width="13"
                  height="13"
                  aria-hidden="true"
                >
                  <path
                    d="M7 17L17 7M9 7h8v8"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  </Section>
);

export default Certifications;
