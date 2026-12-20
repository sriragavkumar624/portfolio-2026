import React from 'react';
import { motion } from 'framer-motion';
import { FaTrophy, FaMedal, FaBuilding } from 'react-icons/fa';
import { achievementsData } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';

const Achievements = () => {
  const { theme } = useTheme();

  return (
    <section id="achievements" className={`py-24 relative z-10 ${
      theme === 'dark' ? 'bg-[#050505]' : 'bg-white'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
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
            Honors & Awards
          </span>
          <h2 className={`text-3xl sm:text-5xl font-extrabold ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
            Key <span className={`bg-clip-text text-transparent ${
              theme === 'dark'
                ? 'bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-600'
                : 'bg-gradient-to-r from-red-600 to-rose-600'
            }`}>Achievements</span>
          </h2>
          <div className={`w-20 h-1 mx-auto rounded-full ${
            theme === 'dark' ? 'bg-gradient-to-r from-amber-300 via-yellow-500 to-amber-600' : 'bg-gradient-to-r from-red-500 to-rose-600'
          }`} />
        </motion.div>

        {/* Achievement Showcase */}
        <div className="max-w-4xl mx-auto">
          {achievementsData.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass-card glass-card-hover p-8 sm:p-10 rounded-3xl relative overflow-hidden group shadow-2xl"
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                <div className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center shadow-xl flex-shrink-0 group-hover:scale-110 transition-transform duration-300 ${
                  theme === 'dark'
                    ? 'bg-gradient-to-tr from-amber-300 via-yellow-500 to-amber-700 text-neutral-950 shadow-amber-500/30'
                    : 'bg-gradient-to-tr from-red-600 via-rose-600 to-amber-500 text-amber-300 shadow-red-500/30'
                }`}>
                  <FaTrophy className="text-3xl sm:text-4xl" />
                </div>

                <div className="space-y-3 flex-1">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className={`px-3 py-1 rounded-full border text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 ${
                      theme === 'dark'
                        ? 'bg-amber-500/10 border-amber-500/30 text-amber-400'
                        : 'bg-red-50 border-red-200 text-red-700'
                    }`}>
                      <FaMedal /> {item.badge}
                    </span>
                  </div>

                  <h3 className={`text-2xl sm:text-3xl font-bold leading-snug ${
                    theme === 'dark' ? 'text-white' : 'text-slate-900'
                  }`}>
                    {item.title}
                  </h3>

                  <div className={`flex items-center gap-2 text-sm font-medium ${
                    theme === 'dark' ? 'text-amber-300' : 'text-red-600'
                  }`}>
                    <FaBuilding />
                    <span>{item.organization}</span>
                  </div>

                  <p className={`text-sm sm:text-base leading-relaxed font-light ${
                    theme === 'dark' ? 'text-neutral-300' : 'text-slate-600'
                  }`}>
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Achievements;
