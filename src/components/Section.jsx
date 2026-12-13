// The shell every section shares: the 1200px column, its top padding, and
// the small accent label above the heading.
const Section = ({ id, eyebrow, heading, lead, headingSize, children }) => (
  <section
    id={id}
    className="mx-auto w-full max-w-[1200px] px-4 pt-24 sm:px-6 md:pt-32 lg:px-10 lg:pt-40"
    style={{ scrollMarginTop: "70px" }}
  >
    {eyebrow && (
      <p className="m-0 text-[12.5px] font-bold uppercase tracking-[0.16em] text-accent">
        {eyebrow}
      </p>
    )}
    {heading && (
      <h2
        className="mt-3.5 font-display font-extrabold leading-[0.94] tracking-[-0.045em] text-white"
        style={{
          fontSize: headingSize || "clamp(48px, 6.4vw, 88px)",
          maxWidth: "900px",
        }}
      >
        {heading}
      </h2>
    )}
    {lead && (
      <p className="mt-5 max-w-[560px] text-[18px] leading-[1.55] text-muted">
        {lead}
      </p>
    )}
    {children}
  </section>
);

export default Section;
