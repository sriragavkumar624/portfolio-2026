import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaMapMarkerAlt, FaCode, FaGamepad, FaLaptopCode, FaRocket } from 'react-icons/fa';
import { personalInfo } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';

const About = () => {
  const { theme } = useTheme();

  const highlightCards = [
    {
      icon: <FaGraduationCap className={`text-3xl ${theme === 'dark' ? 'text-amber-400' : 'text-red-600'}`} />,
      title: "Education",
      subtitle: personalInfo.education.degree,
      description: `${personalInfo.education.institution}, ${personalInfo.education.location}`,
    },
    {
      icon: <FaLaptopCode className={`text-3xl ${theme === 'dark' ? 'text-yellow-400' : 'text-rose-600'}`} />,
      title: "Frontend & Angular",
      subtitle: "UI & Modern Web Apps",
      description: "Crafting intuitive web applications using React, Angular, and modern CSS architecture.",
    },
    {
      icon: <FaGamepad className={`text-3xl ${theme === 'dark' ? 'text-amber-300' : 'text-red-500'}`} />,
      title: "Future Aspirations",
      subtitle: "Game Development",
      description: "Passionate about graphics programming, interactive mechanics, and game engines.",
    },
    {
      icon: <FaRocket className={`text-3xl ${theme === 'dark' ? 'text-yellow-500' : 'text-emerald-600'}`} />,
      title: "Innovation Focus",
      subtitle: "Smart Engineering",
      description: "Building smart IoT and real-time monitoring solutions to solve real-world problems.",
    },
  ];

  return (
    <section id="about" className={`py-24 relative z-10 border-t border-b ${
      theme === 'dark' ? 'bg-[#0a0a0a]/90 border-amber-500/15' : 'bg-slate-50 border-red-100'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-3 mb-16"
        >
          <span className={`text-xs sm:text-sm font-semibold tracking-widest uppercase ${
            theme === 'dark' ? 'text-amber-400' : 'text-red-600'
          }`}>
            Get To Know Me
          </span>
          <h2 className={`text-3xl sm:text-5xl font-extrabold ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
            About <span className={`bg-clip-text text-transparent ${
              theme === 'dark'
                ? 'bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-600'
                : 'bg-gradient-to-r from-red-600 to-rose-600'
            }`}>Me</span>
          </h2>
          <div className={`w-20 h-1 mx-auto rounded-full ${
            theme === 'dark' ? 'bg-gradient-to-r from-amber-300 via-yellow-500 to-amber-600' : 'bg-gradient-to-r from-red-500 to-rose-600'
          }`} />
        </motion.div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Detailed Narrative */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="glass-card p-8 rounded-3xl relative overflow-hidden">
              <h3 className={`text-2xl font-bold mb-4 flex items-center gap-3 ${
                theme === 'dark' ? 'text-white' : 'text-slate-900'
              }`}>
                <FaCode className={theme === 'dark' ? 'text-amber-400' : 'text-red-600'} />
                Engineering Passionate & Frontend Enthusiast
              </h3>

              <p className={`leading-relaxed text-base sm:text-lg mb-4 font-light ${
                theme === 'dark' ? 'text-neutral-300' : 'text-slate-700'
              }`}>
                I am an <strong className={theme === 'dark' ? 'text-amber-300' : 'text-red-700 font-semibold'}>{personalInfo.role}</strong> pursuing my degree at{' '}
                <span className={theme === 'dark' ? 'text-yellow-300' : 'text-red-600 font-medium'}>{personalInfo.education.institution}</span> in {personalInfo.education.location}.
              </p>

              <p className={`leading-relaxed text-sm sm:text-base font-light mb-6 ${
                theme === 'dark' ? 'text-neutral-400' : 'text-slate-600'
              }`}>
                My technical journey centers on web application engineering—mastering component architecture, reactive data flows in Angular & React, dynamic UI animations, and clean responsive styling. I enjoy transforming complex problems into elegant, user-centric software solutions.
              </p>

              <div className={`pt-4 border-t flex flex-wrap items-center gap-6 text-sm ${
                theme === 'dark' ? 'border-amber-500/15 text-neutral-300' : 'border-red-100 text-slate-700'
              }`}>
                <div className="flex items-center gap-2">
                  <FaGraduationCap className={theme === 'dark' ? 'text-amber-400' : 'text-red-600'} />
                  <span>{personalInfo.education.degree}</span>
                </div>
                <div className="flex items-center gap-2">
                  <FaMapMarkerAlt className={theme === 'dark' ? 'text-yellow-400' : 'text-rose-600'} />
                  <span>{personalInfo.education.location}</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Key Feature Cards Grid */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {highlightCards.map((card, idx) => (
              <div
                key={idx}
                className="glass-card glass-card-hover p-6 rounded-2xl flex flex-col justify-between"
              >
                <div>
                  <div className="mb-4">{card.icon}</div>
                  <h4 className={`text-lg font-bold mb-1 ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{card.title}</h4>
                  <p className={`text-xs font-semibold mb-2 ${theme === 'dark' ? 'text-amber-300' : 'text-red-600'}`}>{card.subtitle}</p>
                  <p className={`text-xs leading-relaxed font-light ${theme === 'dark' ? 'text-neutral-400' : 'text-slate-600'}`}>{card.description}</p>
                </div>
              </div>
            ))}
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default About;
