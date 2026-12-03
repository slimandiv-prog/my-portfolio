import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Skills from "./components/Skills.jsx";
import Projects from "./components/Projects.jsx";
import Experience from "./components/Experience.jsx";
import Education from "./components/Education.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <div className="intro-grid wrap">
          <About />
          <Skills />
        </div>
        <Projects />
        <div className="bottom-grid wrap">
          <Experience />
          <Education />
        </div>
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
