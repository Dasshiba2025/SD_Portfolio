import Navbar from "./components/layouts/Navbar";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Skills from "./components/sections/Skills";
import Certifications from "./components/sections/Certifications";
import Projects from "./components/sections/Projects";
import Contact from "./components/sections/Contact";
import Footer from "./components/layouts/Footer";

function App() {
  return (
    <div className="relative min-h-screen bg-[url('/hero-bg.jpg')] bg-cover bg-center bg-fixed">

      {/* Global Overlay */}
      <div className="fixed inset-0 -z-0 bg-black/60"></div>

      <div className="relative z-10">
        <Navbar />

        <main>
          <Hero />
          <About />
          <Skills />
          <Certifications />
          <Projects />
          <Contact />
        </main>

        <Footer />
      </div>

    </div>
  );
}
export default App;