import React from "react";
import { profile, profile2 } from "../assets";

const Hero = () => {
  return (
    <main className="w-full md:w-[50rem] mx-auto bg-slate-500 bg-opacity-20 rounded-3xl relative top-28 container h-min overflow-auto p-4 md:p-5">
      <div className="flex flex-col pt-20 md:pt-0 md:flex-row md:justify-around md:items-center h-full">
        <div className="w-full md:w-[25rem] text-center md:text-left">
          <h1 className="text-5xl font-bold text-white">
            <span className="tracking-tight">hi, i'm palash</span> 👋
          </h1>
          <p className="mt-4 text-md text-white tracking-wider">
            I am an undergraduate Computer Science Student at{" "}
            <span className="font-extrabold text-yellow-300">NMIMS MPSTME</span>{" "}
            in Mumbai. I am in my{" "}
            <span className="font-extrabold text-yellow-300">3rd year</span> of
            the B.Tech Integrated Program and I am currently looking for{" "}
            <span className="font-extrabold text-yellow-300">Internships</span>{" "}
            in the field of Software Development and Web Development.
          </p>
        </div>
        <div className="mt-8 md:mt-0">
          <img
            className="w-32 h-32 object-cover object-right-top rounded-full mx-auto md:mx-0"
            src={profile2}
            alt=""
          />
        </div>
      </div>
    </main>
  );
};

export default Hero;
