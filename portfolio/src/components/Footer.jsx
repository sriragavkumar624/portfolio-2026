import React from 'react';
import { Link } from 'react-scroll';
import { FaChevronUp, FaCode } from 'react-icons/fa';
import { personalInfo } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';

const Footer = () => {
  const { theme } = useTheme();

  return (
    <footer className={`relative z-10 border-t py-12 ${
      theme === 'dark' ? 'bg-black border-amber-500/20 text-neutral-400' : 'bg-white border-red-200 text-slate-600'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b ${
          theme === 'dark' ? 'border-amber-500/15' : 'border-red-100'
        }`}>
          
          {/* Logo Brand */}
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-lg ${
              theme === 'dark'
                ? 'bg-gradient-to-tr from-amber-400 to-yellow-600 text-neutral-950 shadow-amber-500/30'
                : 'bg-gradient-to-tr from-red-600 to-rose-500 text-white shadow-red-500/30'
            }`}>
              <FaCode className="text-xl" />
            </div>
            <div>
              <span className={`text-lg font-bold tracking-tight ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                {personalInfo.name}
              </span>
              <p className={`text-xs font-medium ${theme === 'dark' ? 'text-amber-400' : 'text-red-600'}`}>Information Technology Student</p>
            </div>
          </div>

          {/* Nav quick links */}
          <div className={`flex flex-wrap justify-center gap-6 text-sm font-medium ${
            theme === 'dark' ? 'text-neutral-300' : 'text-slate-700'
          }`}>
            <Link to="hero" smooth={true} duration={500} className={`cursor-pointer transition-colors ${
              theme === 'dark' ? 'hover:text-amber-300' : 'hover:text-red-600'
            }`}>Home</Link>
            <Link to="about" smooth={true} duration={500} className={`cursor-pointer transition-colors ${
              theme === 'dark' ? 'hover:text-amber-300' : 'hover:text-red-600'
            }`}>About</Link>
            <Link to="skills" smooth={true} duration={500} className={`cursor-pointer transition-colors ${
              theme === 'dark' ? 'hover:text-amber-300' : 'hover:text-red-600'
            }`}>Skills</Link>
            <Link to="projects" smooth={true} duration={500} className={`cursor-pointer transition-colors ${
              theme === 'dark' ? 'hover:text-amber-300' : 'hover:text-red-600'
            }`}>Projects</Link>
            <Link to="contact" smooth={true} duration={500} className={`cursor-pointer transition-colors ${
              theme === 'dark' ? 'hover:text-amber-300' : 'hover:text-red-600'
            }`}>Contact</Link>
          </div>

          {/* Back to top button */}
          <Link
            to="hero"
            smooth={true}
            duration={500}
            className={`w-10 h-10 rounded-full border flex items-center justify-center cursor-pointer transition-all shadow-md ${
              theme === 'dark'
                ? 'bg-neutral-950 border-neutral-800 text-amber-300 hover:text-amber-200 hover:border-amber-400'
                : 'bg-red-50 border-red-200 text-red-600 hover:text-red-800 hover:border-red-400'
            }`}
            aria-label="Back to Top"
          >
            <FaChevronUp />
          </Link>
        </div>

        {/* Bottom Credits */}
        <div className={`pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs ${
          theme === 'dark' ? 'text-neutral-500' : 'text-slate-400'
        }`}>
          <p>© {new Date().getFullYear()} {personalInfo.name}. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Crafted with React, Tailwind CSS v4 & Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
