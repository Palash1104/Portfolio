import Ball from "./Ball";
import { motion } from "framer-motion";
import { technologies } from "../assets/constants.js";

const TechStack = () => {
  return (
    <main className="w-[90%] md:w-[50rem] mt-10 mx-auto bg-slate-500 bg-opacity-20 rounded-3xl relative top-28 container h-min p-4 md:p-5 flex flex-col">
      <div className="flex items-center justify-center mb-5">
        <h1 className="text-3xl font-bold select-none">Tech Stack</h1>
      </div>
      <div className="flex flex-row flex-wrap justify-center gap-2 sm:gap-10">
        {technologies.map((tech) => (
          <div
            className="md:w-36 md:h-36 sm:w-28 sm:h-28 w-24 h-24 flex flex-col justify-center items-center cursor-pointer hover:scale-110 transition-transform"
            key={tech.name}
          >
            <Ball icon={tech.icon} />
            <p className="text-center sm:text-sm text-xs mt-2 select-none">
              {tech.name}
            </p>
          </div>
        ))}
      </div>
    </main>
  );
};

export default TechStack;
