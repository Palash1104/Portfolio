import {
  Banner,
  Navbar,
  Hero,
  Work,
  Stack,
  Experience,
  Recognition,
  Certifications,
  About,
  Contact,
  Footer,
  Stars,
  SideNav,
} from "./components";

// One long page, dark, with the dots globe turning behind everything.
const App = () => (
  <div className="relative min-h-screen w-full overflow-x-hidden bg-ink">
    <Stars className="pointer-events-none fixed inset-0 z-0" />

    <div className="relative z-[1]">
      <Banner />
      <Navbar />
      <SideNav />
      <Hero />
      <Work />
      <Stack />
      <Experience />
      <Recognition />
      <Certifications />
      <About />
      <Contact />
      <Footer />
    </div>
  </div>
);

export default App;
