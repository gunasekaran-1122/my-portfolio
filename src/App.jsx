import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import CTA from "./components/CTA";
import Projects from "./components/Projects";
import GithubCTA from "./components/GithubCTA";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { CustomCursor, Divider } from "./components/ui";
import { settings } from "./data/content";

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      {settings.noise ? <div className="noise-layer" aria-hidden="true" /> : null}
      {settings.customCursor ? <CustomCursor /> : null}

      <Nav />

      <main>
        <Hero />
        <Divider />
        <About />
        <Experience />
        <Skills />
        <Divider />
        <CTA />
        <Divider />
        <Projects />
        <GithubCTA />
        <Divider />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
