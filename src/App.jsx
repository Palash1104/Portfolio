import { Suspense } from "react";
import { BrowserRouter } from "react-router-dom";
import { Hero, Navbar, Stars, TechStack, Projects } from "./components";

const App = () => {
  return (
    <BrowserRouter>
      <div className="relative z-0 bg-primary h-screen w-screen">
        <Navbar />
        <Stars className="fixed inset-0 z-[-1] bg-primary" />
        <Hero />
        <TechStack />
        <Projects />
      </div>
    </BrowserRouter>
  );
};

export default App;
