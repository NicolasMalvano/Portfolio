import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Contact from "./components/Contact";
import ExperienceEducation from "./components/ExperienceEducation";
import Projects from "./components/Projects";
import Skills from "./components/Skills";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero/>
      <About/>
      <Skills/>
      <Projects/>
      <ExperienceEducation/>
      <Contact/>
    </main>
  );
}