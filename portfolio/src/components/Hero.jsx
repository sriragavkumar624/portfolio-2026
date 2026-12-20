import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { FaGithub, FaLinkedin, FaInstagram, FaEnvelope, FaDownload, FaArrowRight, FaCode } from 'react-icons/fa';
import { personalInfo } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';
import profileImg from '../assets/portfolio.jpg.jpg';

const Hero = () => {
  const { theme } = useTheme();
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const roles = personalInfo.titles;
    const currentFullText = roles[currentRoleIndex];

    const handleTyping = () => {
      if (!isDeleting) {
        setDisplayedText(currentFullText.substring(0, displayedText.length + 1));
        if (displayedText === currentFullText) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setDisplayedText(currentFullText.substring(0, displayedText.length - 1));
        if (displayedText === '') {
          setIsDeleting(false);
          setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    };

    const typingSpeed = isDeleting ? 40 : 80;
    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, currentRoleIndex]);

  return (
    <section id="hero" className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden bg-grid-pattern">
      {/* Ambient Glow Blobs */}
      <div className={`absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl pointer-events-none animate-pulse-slow ${
        theme === 'dark' ? 'bg-amber-500/15' : 'bg-red-500/20'
      }`} />
      <div className={`absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full blur-3xl pointer-events-none animate-pulse-slow ${
        theme === 'dark' ? 'bg-yellow-600/15' : 'bg-rose-500/20'
      }`} style={{ animationDelay: '2s' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Side: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-6 text-center lg:text-left"
          >
            {/* Status Pill */}
            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-md border ${
              theme === 'dark'
                ? 'bg-neutral-950/85 border-amber-500/30 text-amber-300'
                : 'bg-red-50/90 border-red-200 text-red-600 shadow-sm'
            }`}>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
              <span className="text-xs sm:text-sm font-medium">
                Available for Internships & Full-Time Roles
              </span>
            </div>

            {/* Main Heading */}
            <h1 className={`text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight ${
              theme === 'dark' ? 'text-white' : 'text-slate-900'
            }`}>
              Hi, I'm <br />
              <span className={`bg-clip-text text-transparent ${
                theme === 'dark'
                  ? 'bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-600 neon-text-gold'
                  : 'bg-gradient-to-r from-red-600 via-rose-600 to-red-800 neon-text-red'
              }`}>
                {personalInfo.name}
              </span>
            </h1>

            {/* Typing Role Effect */}
            <div className="text-xl sm:text-3xl font-semibold h-10 flex items-center justify-center lg:justify-start gap-2">
              <span className={theme === 'dark' ? 'text-amber-400' : 'text-red-600'}>&gt;</span>
              <span className={`bg-clip-text text-transparent ${
                theme === 'dark'
                  ? 'bg-gradient-to-r from-amber-200 to-yellow-400'
                  : 'bg-gradient-to-r from-red-700 to-rose-700 font-bold'
              }`}>
                {displayedText}
              </span>
              <span className={`w-0.5 h-7 animate-pulse ${theme === 'dark' ? 'bg-amber-400' : 'bg-red-600'}`} />
            </div>

            {/* Objective */}
            <p className={`text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light ${
              theme === 'dark' ? 'text-neutral-400' : 'text-slate-600'
            }`}>
              {personalInfo.objective}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <Link
                to="projects"
                smooth={true}
                duration={500}
                offset={-80}
                className={`cursor-pointer group relative inline-flex items-center gap-3 px-7 py-3.5 rounded-full font-semibold text-sm sm:text-base transition-all duration-300 hover:scale-105 ${
                  theme === 'dark'
                    ? 'bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-600 text-neutral-950 shadow-lg shadow-amber-500/30'
                    : 'bg-gradient-to-r from-red-600 via-rose-600 to-red-700 text-white shadow-lg shadow-red-500/30'
                }`}
              >
                <span>View Projects</span>
                <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                to="contact"
                smooth={true}
                duration={500}
                offset={-80}
                className={`cursor-pointer px-7 py-3.5 rounded-full font-semibold text-sm sm:text-base backdrop-blur-md border transition-all duration-300 hover:scale-105 ${
                  theme === 'dark'
                    ? 'bg-neutral-950/85 border-neutral-700/80 hover:border-amber-400/70 text-neutral-200 hover:text-amber-200'
                    : 'bg-white border-red-200 hover:border-red-400 text-slate-800 hover:text-red-600 shadow-sm'
                }`}
              >
                Contact Me
              </Link>

              <a
                href={personalInfo.socials.resume}
                download
                className={`inline-flex items-center gap-2 px-5 py-3 rounded-full border text-sm font-medium transition-all duration-300 ${
                  theme === 'dark'
                    ? 'bg-amber-500/10 border-amber-500/30 text-amber-300 hover:text-amber-100 hover:bg-amber-500/20'
                    : 'bg-red-50 border-red-300 text-red-700 hover:bg-red-100 hover:text-red-800'
                }`}
              >
                <FaDownload className="text-xs" />
                <span>Resume</span>
              </a>
            </div>

            {/* Social Icons */}
            <div className="flex items-center justify-center lg:justify-start gap-5 pt-4">
              <span className={`text-xs font-semibold uppercase tracking-wider ${
                theme === 'dark' ? 'text-neutral-500' : 'text-slate-400'
              }`}>
                Connect:
              </span>
              <a
                href={personalInfo.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-300 shadow-md ${
                  theme === 'dark'
                    ? 'bg-neutral-950 border-neutral-800 text-neutral-300 hover:text-amber-300 hover:border-amber-400'
                    : 'bg-white border-red-200 text-slate-700 hover:text-red-600 hover:border-red-400'
                }`}
                aria-label="GitHub"
              >
                <FaGithub className="text-lg" />
              </a>
              <a
                href={personalInfo.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-300 shadow-md ${
                  theme === 'dark'
                    ? 'bg-neutral-950 border-neutral-800 text-neutral-300 hover:text-amber-300 hover:border-amber-400'
                    : 'bg-white border-red-200 text-slate-700 hover:text-red-600 hover:border-red-400'
                }`}
                aria-label="LinkedIn"
              >
                <FaLinkedin className="text-lg" />
              </a>
              <a
                href={personalInfo.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-300 shadow-md ${
                  theme === 'dark'
                    ? 'bg-neutral-950 border-neutral-800 text-neutral-300 hover:text-amber-300 hover:border-amber-400'
                    : 'bg-white border-red-200 text-slate-700 hover:text-red-600 hover:border-red-400'
                }`}
                aria-label="Instagram"
              >
                <FaInstagram className="text-lg" />
              </a>
              <a
                href={`mailto:${personalInfo.socials.email}`}
                className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-300 shadow-md ${
                  theme === 'dark'
                    ? 'bg-neutral-950 border-neutral-800 text-neutral-300 hover:text-amber-300 hover:border-amber-400'
                    : 'bg-white border-red-200 text-slate-700 hover:text-red-600 hover:border-red-400'
                }`}
                aria-label="Email"
              >
                <FaEnvelope className="text-lg" />
              </a>
            </div>
          </motion.div>

          {/* Right Side: Profile Image Circle + Details Below */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 flex flex-col items-center text-center"
          >
            {/* 1. Fully Rounded Circular Image Frame (Blue Circle from User Diagram) */}
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 group">
              {/* Outer Glowing Neon Blur Ring */}
              <div className={`absolute -inset-2 rounded-full blur-xl opacity-60 animate-pulse-slow ${
                theme === 'dark'
                  ? 'bg-gradient-to-tr from-amber-300 via-yellow-500 to-amber-700'
                  : 'bg-gradient-to-tr from-red-500 via-rose-500 to-amber-500'
              }`} />

              {/* Main Circular Image Box */}
              <div className={`relative w-full h-full rounded-full border-4 p-1.5 shadow-2xl overflow-hidden transition-transform duration-300 group-hover:scale-105 ${
                theme === 'dark'
                  ? 'bg-black border-amber-500/70 shadow-amber-950/60'
                  : 'bg-white border-red-500 shadow-red-500/20'
              }`}>
                <img
                  src={profileImg}
                  alt={personalInfo.name}
                  className="w-full h-full rounded-full object-cover object-top"
                />
              </div>
            </div>

            {/* 2. Details Block Positioned Below the Circle (Brown Container from User Diagram) */}
            <div className={`mt-6 space-y-2 max-w-sm p-4 rounded-2xl backdrop-blur-md border ${
              theme === 'dark'
                ? 'bg-neutral-950/70 border-amber-500/25'
                : 'bg-white/80 border-red-100 shadow-lg shadow-red-500/5'
            }`}>
              {/* Name */}
              <h3 className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${
                theme === 'dark' ? 'text-white' : 'text-slate-900'
              }`}>
                {personalInfo.name}
              </h3>

              {/* Institution */}
              <p className={`text-xs sm:text-sm font-semibold ${
                theme === 'dark' ? 'text-amber-300' : 'text-red-600'
              }`}>
                {personalInfo.education.institution}
              </p>

              {/* Badge */}
              <div className="pt-1">
                <span className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border text-xs font-semibold shadow-sm ${
                  theme === 'dark'
                    ? 'bg-amber-500/10 border-amber-500/40 text-amber-300'
                    : 'bg-red-50 border-red-300 text-red-700'
                }`}>
                  <FaCode /> IT Undergrad & Dev
                </span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
