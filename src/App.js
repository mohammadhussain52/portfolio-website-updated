import React, { useCallback, useEffect, useState } from "react";
import "./App.css";
import Preloader from "./components/Preloader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Experience from "./components/Experience";
import Tools from "./components/Tools";
import Projects from "./components/Projects";
import HowIWork from "./components/HowIWork";
import Services from "./components/Services";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import SearchPalette from "./components/SearchPalette";
import ResumeModal from "./components/ResumeModal";
import { useRevealOnScroll } from "./hooks";
import { profile } from "./data";
import { FaWhatsapp } from "react-icons/fa";
import { FiArrowUp } from "react-icons/fi";

const App = () => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useRevealOnScroll();

  // Ctrl/Cmd + K or "/" opens search anywhere on the page.
  useEffect(() => {
    const onKey = (e) => {
      const typing = ["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName);
      if ((e.key.toLowerCase() === "k" && (e.ctrlKey || e.metaKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const openResume = useCallback(() => {
    setSearchOpen(false);
    setResumeOpen(true);
  }, []);

  return (
    <>
      <Preloader />
      <Navbar onSearch={() => setSearchOpen(true)} onResume={openResume} />
      <main>
        <Hero />
        <Stats />
        <Experience />
        <Tools />
        <Projects />
        <HowIWork />
        <Services />
        <Contact />
      </main>
      <Footer />

      <a className="float-chat" href={profile.whatsapp} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">
        <FaWhatsapp />
      </a>
      <button
        className={`float-top ${showTop ? "show" : ""}`}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
      >
        <FiArrowUp />
      </button>

      <SearchPalette open={searchOpen} onClose={() => setSearchOpen(false)} onResume={openResume} />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
};

export default App;
