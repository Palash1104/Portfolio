import React from "react";
import { BrowserRouter } from "react-router-dom";
import { Hero, Navbar, Stars } from "./components";

const App = () => {
  return (
    <BrowserRouter>
      <div className="relative z-0 bg-primary h-screen w-screen">
        <Stars className="fixed inset-0 z-[-1] bg-primary" />
        <Navbar />
        <Hero />
      </div>
    </BrowserRouter>
  );
};

export default App;
