import { SmoothScroll } from "./motion.jsx";
import Hero from "./Hero.jsx";
import Preflight from "./Preflight.jsx";
import { Strip, Nav, Marquee, Copy, Fix, Role, Final } from "./Sections.jsx";

export default function App() {
  return (
    <>
      <SmoothScroll />
      <Strip />
      <Nav />
      <main id="top" className="pt-[96px]">
        <Hero />
        <Marquee />
        <Copy />
        <Fix />
        <Preflight />
        <Role />
        <Final />
      </main>
    </>
  );
}
