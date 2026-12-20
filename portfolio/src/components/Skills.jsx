import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaReact,
  FaAngular,
  FaJs,
  FaHtml5,
  FaCss3Alt,
  FaPython,
  FaDatabase,
  FaJava,
  FaGitAlt,
  FaGithub,
  FaLaptopCode
} from 'react-icons/fa';
import { skillsData } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';

const iconMap = {
  FaReact: FaReact,
  FaAngular: FaAngular,
  FaJs: FaJs,
  FaHtml5: FaHtml5,
  FaCss3Alt: FaCss3Alt,
  FaPython: FaPython,
  FaDatabase: FaDatabase,
  FaJava: FaJava,
  FaGitAlt: FaGitAlt,
  FaGithub: FaGithub,
};

const categories = ['All', 'Frontend', 'Languages', 'Database', 'Tools'];

const Skills = () => {
  const { theme } = useTheme();
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredSkills = activeCategory === 'All'
    ? skillsData
    : skillsData.filter((skill) => skill.category === activeCategory);

  return (
    <section id="skills" className={`py-24 relative z-10 ${
      theme === 'dark' ? 'bg-[#050505]' : 'bg-white'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-3 mb-12"
        >
          <span className={`text-xs sm:text-sm font-semibold tracking-widest uppercase ${
            theme === 'dark' ? 'text-amber-400' : 'text-red-600'
          }`}>
            Technical Proficiency
          </span>
          <h2 className={`text-3xl sm:text-5xl font-extrabold ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
            Skills & <span className={`bg-clip-text text-transparent ${
              theme === 'dark'
                ? 'bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-600'
                : 'bg-gradient-to-r from-red-600 to-rose-600'
            }`}>Technologies</span>
          </h2>
          <div className={`w-20 h-1 mx-auto rounded-full ${
            theme === 'dark' ? 'bg-gradient-to-r from-amber-300 via-yellow-500 to-amber-600' : 'bg-gradient-to-r from-red-500 to-rose-600'
          }`} />
        </motion.div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? theme === 'dark'
                    ? 'bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-600 text-neutral-950 font-semibold shadow-lg shadow-amber-500/30 scale-105'
                    : 'bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-lg shadow-red-500/30 scale-105'
                  : theme === 'dark'
                    ? 'bg-neutral-950 border border-neutral-800 text-neutral-400 hover:text-amber-300 hover:border-amber-500/40'
                    : 'bg-red-50 border border-red-200 text-slate-700 hover:text-red-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          {filteredSkills.map((skill, idx) => {
            const IconComponent = iconMap[skill.icon] || FaLaptopCode;
            const progressGradient = theme === 'dark'
              ? 'from-amber-300 via-yellow-500 to-amber-600'
              : 'from-red-500 to-rose-600';

            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="glass-card glass-card-hover p-6 rounded-2xl flex flex-col items-center justify-between text-center relative group"
              >
                <div className={`w-14 h-14 rounded-2xl border flex items-center justify-center mb-4 group-hover:scale-110 transition-all duration-300 shadow-md ${
                  theme === 'dark'
                    ? 'bg-neutral-950 border-amber-500/20 text-amber-300 group-hover:text-amber-200 group-hover:border-amber-400/60'
                    : 'bg-red-50 border-red-200 text-red-600 group-hover:text-red-700'
                }`}>
                  <IconComponent className="text-3xl" />
                </div>

                <h3 className={`text-base font-bold mb-1 ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{skill.name}</h3>
                <span className={`text-xs mb-4 font-light ${theme === 'dark' ? 'text-neutral-400' : 'text-slate-500'}`}>{skill.category}</span>

                {/* Progress bar */}
                <div className={`w-full rounded-full h-1.5 overflow-hidden border ${
                  theme === 'dark' ? 'bg-neutral-950 border-neutral-800' : 'bg-red-50 border-red-200'
                }`}>
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className={`h-full bg-gradient-to-r ${progressGradient} rounded-full`}
                  />
                </div>
                <span className={`text-[10px] font-semibold mt-2 ${theme === 'dark' ? 'text-amber-300/80' : 'text-slate-600'}`}>
                  {skill.level}% Mastery
                </span>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Skills;
