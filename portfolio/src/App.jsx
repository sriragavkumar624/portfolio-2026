import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import Navbar from './components/Navbar';
import ParticlesBackground from './components/ParticlesBackground';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Internship from './components/Internship';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Loader from './components/Loader';

function MainApp() {
  const [loading, setLoading] = useState(true);
  const { theme } = useTheme();

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`relative min-h-screen font-['Poppins',sans-serif] transition-colors duration-400 ${
      theme === 'dark' ? 'bg-[#050505] text-neutral-100 selection:bg-amber-500 selection:text-black' : 'bg-white text-slate-900 selection:bg-red-500 selection:text-white'
    }`}>
      {/* Loading Animation */}
      <AnimatePresence>
        {loading && <Loader />}
      </AnimatePresence>

      {/* Interactive Particles Background */}
      <ParticlesBackground />

      {/* Main Layout Navigation & Sections */}
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Internship />
        <Projects />
        <Certifications />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <MainApp />
    </ThemeProvider>
  );
}

export default App;
