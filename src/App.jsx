import Navbar from "./components/Navbar";
import CustomCursor from "./components/CustomCursor";
import "./styles/hero.css";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Projects from "./sections/Projects";
import Experience from "./sections/Experience";
import Achievements from "./sections/Achievements";
import Contact from "./sections/Contact";
import PersonalInterlude from "./sections/PersonalInterlude";
import "./styles/global.css";
import "./styles/animations.css";

function App() {
  return (
    <>
      <CustomCursor />

      <Navbar />

      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <PersonalInterlude />
        <Contact />
      </main>
    </>
  );
}

export default App;
