import logo from "../assets/logo.png";
import { nav, profile } from "../data/content";

// Sticky bar: the mark on the left, section links in the middle (hidden on
// narrow screens), and the one call to action on the right.
const Navbar = () => (
  <header className="sticky top-0 z-10 flex h-16 items-stretch justify-between border-b border-white/10 bg-black/70 backdrop-blur-[14px]">
    <a href="#top" className="flex items-center gap-2.5 px-5 text-white">
      <img src={logo} alt="" className="h-[34px] w-[34px] object-cover" />
      <span className="font-display text-[19px] font-extrabold tracking-[-0.02em]">
        {profile.shortName}
      </span>
    </a>

    <div className="hidden items-stretch lg:flex">
      {nav.map((item) => (
        <a
          key={item.href}
          href={item.href}
          className="mn-navlink flex items-center border-l border-white/10 px-6 text-[15px] font-medium text-[#d4d4d8]"
        >
          {item.label}
        </a>
      ))}
    </div>

    <a
      href="#contact"
      className="mn-btn-light flex items-center gap-2.5 bg-white px-5 text-[15px] font-semibold text-panel"
    >
      <span>Get in touch</span>
      <span className="inline-flex items-center gap-1.5 rounded-full bg-panel px-2.5 py-[3px] text-xs font-bold text-white">
        <span className="h-[7px] w-[7px] rounded-full bg-[#4ade80]" />
        Open
      </span>
    </a>
  </header>
);

export default Navbar;
