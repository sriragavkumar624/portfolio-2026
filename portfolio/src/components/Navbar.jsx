import React, { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import { FaCode, FaSun, FaMoon } from 'react-icons/fa';
import { useTheme } from '../context/ThemeContext';

const navItems = [
  { name: 'Home', target: 'hero' },
  { name: 'About', target: 'about' },
  { name: 'Skills', target: 'skills' },
  { name: 'Experience', target: 'internship' },
  { name: 'Projects', target: 'projects' },
  { name: 'Certifications', target: 'certifications' },
  { name: 'Contact', target: 'contact' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? theme === 'dark'
            ? 'bg-black/85 backdrop-blur-xl border-b border-amber-500/20 py-3 shadow-lg shadow-amber-950/30'
            : 'bg-white/90 backdrop-blur-xl border-b border-red-200 py-3 shadow-lg shadow-red-500/10'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <Link
          to="hero"
          smooth={true}
          duration={500}
          className="cursor-pointer flex items-center gap-2 group"
        >
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-105 ${
            theme === 'dark'
              ? 'bg-gradient-to-tr from-amber-400 to-yellow-600 text-neutral-950 shadow-amber-500/30'
              : 'bg-gradient-to-tr from-red-600 to-rose-500 text-white shadow-red-500/30'
          }`}>
            <FaCode className="text-xl" />
          </div>
          <span className={`text-xl font-bold bg-clip-text text-transparent tracking-tight ${
            theme === 'dark'
              ? 'bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-500'
              : 'bg-gradient-to-r from-red-600 via-rose-600 to-red-800'
          }`}>
            Sri Ragav<span className={theme === 'dark' ? 'text-amber-400' : 'text-red-600'}>.</span>
          </span>
        </Link>

        {/* Desktop Nav Items */}
        <nav className={`hidden md:flex items-center gap-1 p-1.5 rounded-full border backdrop-blur-md ${
          theme === 'dark'
            ? 'bg-neutral-950/80 border-amber-500/15'
            : 'bg-white/80 border-slate-200 shadow-sm'
        }`}>
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.target}
              spy={true}
              smooth={true}
              offset={-80}
              duration={500}
              activeClass={
                theme === 'dark'
                  ? 'bg-gradient-to-r from-amber-500/20 to-yellow-500/20 text-amber-300 border border-amber-500/40 shadow-inner'
                  : 'bg-gradient-to-r from-red-500/20 to-rose-500/20 text-red-700 font-semibold border border-red-300 shadow-inner'
              }
              className={`px-4 py-2 text-sm font-medium rounded-full cursor-pointer transition-all duration-200 ${
                theme === 'dark'
                  ? 'text-neutral-300 hover:text-amber-200'
                  : 'text-slate-700 hover:text-red-600'
              }`}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Desktop Right Actions (Theme Toggle & CTA) */}
        <div className="hidden md:flex items-center gap-3">
          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className={`p-2.5 rounded-full border transition-all duration-300 hover:scale-110 flex items-center justify-center ${
              theme === 'dark'
                ? 'bg-neutral-950 border-neutral-800 text-amber-400 hover:border-amber-400 shadow-md shadow-amber-950/40'
                : 'bg-red-50 border-red-200 text-red-600 hover:border-red-400 shadow-md shadow-red-500/10'
            }`}
            aria-label="Toggle Light/Dark Theme"
            title={theme === 'dark' ? 'Switch to Light Red Theme' : 'Switch to Dark Gold Theme'}
          >
            {theme === 'dark' ? (
              <FaSun className="text-lg animate-spin-slow" />
            ) : (
              <FaMoon className="text-lg" />
            )}
          </button>

          {/* Contact CTA Button */}
          <Link
            to="contact"
            smooth={true}
            duration={500}
            offset={-80}
            className={`cursor-pointer relative inline-flex items-center px-5 py-2.5 text-sm font-semibold rounded-full transition-all duration-300 hover:scale-[1.03] ${
              theme === 'dark'
                ? 'bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-600 hover:from-amber-300 hover:to-yellow-500 text-neutral-950 shadow-md shadow-amber-500/30'
                : 'bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white shadow-md shadow-red-500/30'
            }`}
          >
            Let's Talk
          </Link>
        </div>

        {/* Mobile Buttons */}
        <div className="md:hidden flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className={`p-2 rounded-xl border ${
              theme === 'dark'
                ? 'bg-neutral-950 border-neutral-800 text-amber-400'
                : 'bg-red-50 border-red-200 text-red-600'
            }`}
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <FaSun className="text-xl" /> : <FaMoon className="text-xl" />}
          </button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`p-2.5 rounded-xl border focus:outline-none ${
              theme === 'dark'
                ? 'bg-neutral-950 border-neutral-800 text-amber-200'
                : 'bg-white border-red-200 text-slate-800'
            }`}
            aria-label="Toggle Mobile Menu"
          >
            {isOpen ? <HiX className="text-2xl" /> : <HiMenuAlt3 className="text-2xl" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className={`md:hidden border-b backdrop-blur-2xl overflow-hidden ${
              theme === 'dark'
                ? 'bg-black/95 border-amber-500/20'
                : 'bg-white/95 border-red-200'
            }`}
          >
            <div className="px-6 pt-4 pb-6 space-y-2 flex flex-col">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.target}
                  spy={true}
                  smooth={true}
                  offset={-80}
                  duration={500}
                  onClick={() => setIsOpen(false)}
                  activeClass={
                    theme === 'dark'
                      ? 'text-amber-400 font-semibold bg-amber-500/10 pl-4 border-l-2 border-amber-400'
                      : 'text-red-600 font-semibold bg-red-50 pl-4 border-l-2 border-red-600'
                  }
                  className={`px-3 py-2.5 text-base font-medium rounded-lg transition-all duration-200 ${
                    theme === 'dark'
                      ? 'text-neutral-300 hover:text-amber-200 hover:bg-neutral-900/70'
                      : 'text-slate-700 hover:text-red-600 hover:bg-red-50/60'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
              <div className="pt-3 flex flex-col gap-2">
                <Link
                  to="contact"
                  smooth={true}
                  duration={500}
                  offset={-80}
                  onClick={() => setIsOpen(false)}
                  className={`block text-center py-3 font-semibold rounded-xl shadow-lg ${
                    theme === 'dark'
                      ? 'bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-600 text-neutral-950 shadow-amber-500/30'
                      : 'bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-red-500/30'
                  }`}
                >
                  Let's Talk
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
