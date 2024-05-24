import React from "react";
import { logo } from "../assets";

const Navbar = () => {
  return (
    <nav className="md:w-[30%] sm:w-[40%] xs:w-[50%] w-[70%] h-12 z-20 bg-transparent border-navbar-border hover:border-white border-2 rounded-2xl fixed top-4 left-0 right-0 mx-auto flex justify-center items-center text-sm sm:text-base hover:shadow-navShadow transition backdrop-blur-sm">
      <ul className="flex items-center justify-center md:gap-5 sm:gap-4 xs:gap-3 gap-2">
        <li className="cursor-pointer">
          <img
            src={logo}
            alt=""
            className="xs:w-14 xs:h-14 w-10 h-10 object-cover"
          />
        </li>
        <li>
          <p>&#x2502;</p>
        </li>
        <li className="cursor-pointer">
          <p>projects</p>
        </li>
        <li className="cursor-pointer">
          <p>about</p>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
