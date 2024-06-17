import React from "react";
import { profile2 } from "../assets";
import { socialLinks } from "../assets/constants";

const Hero = () => {
  return (
    <main className="w-[90%] md:w-[50rem] mx-auto bg-slate-500 bg-opacity-20 rounded-3xl relative top-28 container h-min overflow-auto p-4 md:p-5 select-none">
      <div className="flex flex-col pt-20 md:pt-0 md:flex-row md:justify-around md:items-center h-full">
        <div className="w-full md:w-[25rem] text-center md:text-left">
          <h1 className="text-5xl font-bold text-white">
            <span className="tracking-tight">hi, i'm palash</span> 👋
          </h1>
          <p className="mt-8 text-md text-white tracking-wider">
            I am an 18 year old Web Development Enthusiast, pursuing Computer
            Science at{" "}
            <span className="font-extrabold text-yellow-300">NMIMS MPSTME</span>{" "}
            in Mumbai. I am in my{" "}
            <span className="font-extrabold text-yellow-300">3rd year</span> of
            the B.Tech Integrated Program.
          </p>
        </div>
        <div className="mt-8 md:mt-0 select-none">
          <img
            className="w-32 h-32 object-cover object-right-top rounded-full mx-auto md:mx-0"
            src={profile2}
            alt=""
          />
        </div>
      </div>
      <div className="flex flex-row flex-wrap md:justify-start justify-center md:ml-14 mt-8 gap-5">
        {socialLinks.map((link) => (
          <a href={link.href} key={link.href} title={link.alt}>
            <img
              className="sm:w-7 sm:h-7 w-6 h-6"
              src={link.imgSrc}
              alt={link.alt}
            />
          </a>
        ))}
      </div>
    </main>
  );
};

export default Hero;
