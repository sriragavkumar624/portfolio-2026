import React from 'react';
import { motion } from 'framer-motion';
import { FaBriefcase, FaBuilding, FaCheckCircle, FaCalendarAlt } from 'react-icons/fa';
import { internshipData } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';

const Internship = () => {
  const { theme } = useTheme();

  return (
    <section id="internship" className={`py-24 relative z-10 border-t border-b ${
      theme === 'dark' ? 'bg-[#0a0a0a]/90 border-amber-500/15' : 'bg-slate-50 border-red-100'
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
            Work Experience
          </span>
          <h2 className={`text-3xl sm:text-5xl font-extrabold ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
            Internship <span className={`bg-clip-text text-transparent ${
              theme === 'dark'
                ? 'bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-600'
                : 'bg-gradient-to-r from-red-600 to-rose-600'
            }`}>Journey</span>
          </h2>
          <div className={`w-20 h-1 mx-auto rounded-full ${
            theme === 'dark' ? 'bg-gradient-to-r from-amber-300 via-yellow-500 to-amber-600' : 'bg-gradient-to-r from-red-500 to-rose-600'
          }`} />
        </motion.div>

        {/* Timeline Container */}
        <div className="max-w-4xl mx-auto">
          {internshipData.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className={`relative pl-8 sm:pl-12 border-l-2 space-y-6 ${
                theme === 'dark' ? 'border-amber-500/30' : 'border-red-300'
              }`}
            >
              {/* Timeline Marker */}
              <div className={`absolute -left-[17px] top-0 w-8 h-8 rounded-full border-2 flex items-center justify-center shadow-lg ${
                theme === 'dark'
                  ? 'bg-black border-amber-400 text-amber-400 shadow-amber-500/40'
                  : 'bg-white border-red-600 text-red-600 shadow-red-500/30'
              }`}>
                <FaBriefcase className="text-xs" />
              </div>

              {/* Glass Experience Card */}
              <div className="glass-card p-6 sm:p-8 rounded-3xl relative group transition-all duration-300">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                  <div>
                    <h3 className={`text-xl sm:text-2xl font-bold mb-1 ${
                      theme === 'dark' ? 'text-white' : 'text-slate-900'
                    }`}>
                      {item.role}
                    </h3>
                    <div className={`flex items-center gap-2 font-medium text-sm sm:text-base ${
                      theme === 'dark' ? 'text-amber-300' : 'text-red-600'
                    }`}>
                      <FaBuilding />
                      <span>{item.company}</span>
                    </div>
                  </div>
                  <div className={`flex items-center gap-2 px-4 py-1.5 rounded-full border text-xs sm:text-sm font-medium ${
                    theme === 'dark'
                      ? 'bg-amber-500/10 border-amber-500/30 text-amber-300'
                      : 'bg-red-50 border-red-200 text-red-700'
                  }`}>
                    <FaCalendarAlt className="text-xs" />
                    <span>{item.period}</span>
                  </div>
                </div>

                <p className={`text-sm sm:text-base leading-relaxed mb-6 font-light ${
                  theme === 'dark' ? 'text-neutral-300' : 'text-slate-700'
                }`}>
                  {item.description}
                </p>

                <h4 className={`text-xs font-semibold uppercase tracking-wider mb-3 ${
                  theme === 'dark' ? 'text-neutral-400' : 'text-slate-500'
                }`}>
                  Key Achievements & Responsibilities:
                </h4>

                <ul className="space-y-3">
                  {item.highlights.map((point, pIdx) => (
                    <li key={pIdx} className={`flex items-start gap-3 text-sm font-light ${
                      theme === 'dark' ? 'text-neutral-300' : 'text-slate-700'
                    }`}>
                      <FaCheckCircle className={`mt-1 flex-shrink-0 text-sm ${
                        theme === 'dark' ? 'text-amber-400' : 'text-red-600'
                      }`} />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Internship;
