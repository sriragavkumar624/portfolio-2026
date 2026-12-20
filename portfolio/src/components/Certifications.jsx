import React from 'react';
import { motion } from 'framer-motion';
import { FaCertificate, FaPython, FaAward } from 'react-icons/fa';
import { certificationsData } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';

const iconMap = {
  FaPython: FaPython,
  FaCertificate: FaCertificate,
};

const Certifications = () => {
  const { theme } = useTheme();

  return (
    <section id="certifications" className={`py-24 relative z-10 border-t border-b ${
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
            Credentials & Achievements
          </span>
          <h2 className={`text-3xl sm:text-5xl font-extrabold ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
            Certifications & <span className={`bg-clip-text text-transparent ${
              theme === 'dark'
                ? 'bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-600'
                : 'bg-gradient-to-r from-red-600 to-rose-600'
            }`}>Training</span>
          </h2>
          <div className={`w-20 h-1 mx-auto rounded-full ${
            theme === 'dark' ? 'bg-gradient-to-r from-amber-300 via-yellow-500 to-amber-600' : 'bg-gradient-to-r from-red-500 to-rose-600'
          }`} />
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {certificationsData.map((cert, idx) => {
            const IconComp = iconMap[cert.icon] || FaAward;
            return (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="glass-card glass-card-hover p-8 rounded-3xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-4 mb-4">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg ${
                      theme === 'dark'
                        ? 'bg-gradient-to-tr from-amber-400 to-yellow-600 text-neutral-950 shadow-amber-500/30'
                        : 'bg-gradient-to-tr from-red-600 to-rose-500 text-white shadow-red-500/30'
                    }`}>
                      <IconComp className="text-2xl" />
                    </div>
                    <div>
                      <h3 className={`text-xl font-bold mb-1 ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{cert.title}</h3>
                      <p className={`text-xs font-medium ${theme === 'dark' ? 'text-amber-300' : 'text-red-600'}`}>{cert.issuer}</p>
                    </div>
                  </div>

                  <p className={`text-sm leading-relaxed mb-6 font-light ${
                    theme === 'dark' ? 'text-neutral-300' : 'text-slate-600'
                  }`}>
                    {cert.description}
                  </p>
                </div>

                <div className={`pt-4 border-t flex items-center justify-between ${
                  theme === 'dark' ? 'border-amber-500/15' : 'border-red-100'
                }`}>
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${
                    theme === 'dark'
                      ? 'text-amber-300 bg-amber-500/10 border-amber-500/30'
                      : 'text-red-700 bg-red-50 border-red-200'
                  }`}>
                    Verified Credential
                  </span>
                  <span className={`text-xs ${theme === 'dark' ? 'text-neutral-500' : 'text-slate-400'}`}>{cert.date}</span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Certifications;
