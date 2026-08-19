import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Contact from "./components/Contact";
import ExperienceEducation from "./components/ExperienceEducation";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Reveal from "./components/Reveal"

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero/>
      <Reveal>
        <About/>
      </Reveal>
      <Reveal>
        <Skills/>
      </Reveal>
       <Reveal>
        <Projects/>
      </Reveal>
      <Reveal>
        <ExperienceEducation/>
      </Reveal>
      <Reveal>
        <Contact/>
      </Reveal>
    </main>
  );
}