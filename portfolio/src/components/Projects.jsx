import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaFolderOpen, FaLightbulb, FaShieldAlt } from 'react-icons/fa';
import { projectsData } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';

const projectIcons = {
  1: FaLightbulb,
  2: FaShieldAlt,
};

const Projects = () => {
  const { theme } = useTheme();

  return (
    <section id="projects" className={`py-24 relative z-10 ${
      theme === 'dark' ? 'bg-black' : 'bg-white'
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
            theme === 'dark' ? 'text-blue-400' : 'text-red-600'
          }`}>
            Portfolio Showcase
          </span>
          <h2 className={`text-3xl sm:text-5xl font-extrabold ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
            Featured <span className={`bg-clip-text text-transparent ${
              theme === 'dark'
                ? 'bg-gradient-to-r from-blue-400 to-purple-500'
                : 'bg-gradient-to-r from-red-600 to-rose-600'
            }`}>Projects</span>
          </h2>
          <div className={`w-20 h-1 mx-auto rounded-full ${
            theme === 'dark' ? 'bg-gradient-to-r from-blue-500 to-purple-600' : 'bg-gradient-to-r from-red-500 to-rose-600'
          }`} />
        </motion.div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projectsData.map((project, idx) => {
            const IconComp = projectIcons[project.id] || FaFolderOpen;
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="glass-card glass-card-hover rounded-3xl p-8 flex flex-col justify-between relative group"
              >
                <div>
                  {/* Top Bar */}
                  <div className="flex items-center justify-between mb-6">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-300 ${
                      theme === 'dark'
                        ? 'bg-gradient-to-tr from-blue-600 to-purple-600 shadow-purple-500/30'
                        : 'bg-gradient-to-tr from-red-600 to-rose-500 shadow-red-500/30'
                    }`}>
                      <IconComp className="text-2xl" />
                    </div>
                    <span className={`px-3 py-1 rounded-full border text-xs font-medium ${
                      theme === 'dark'
                        ? 'bg-purple-950/60 border-purple-500/30 text-purple-300'
                        : 'bg-red-50 border-red-200 text-red-700'
                    }`}>
                      {project.category}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className={`text-xl sm:text-2xl font-bold mb-3 transition-colors ${
                    theme === 'dark'
                      ? 'text-white group-hover:text-blue-300'
                      : 'text-slate-900 group-hover:text-red-600'
                  }`}>
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className={`text-sm sm:text-base leading-relaxed mb-6 font-light ${
                    theme === 'dark' ? 'text-slate-300' : 'text-slate-600'
                  }`}>
                    {project.description}
                  </p>
                </div>

                <div>
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`px-3 py-1 rounded-lg border text-xs font-mono ${
                          theme === 'dark'
                            ? 'bg-slate-900 border-slate-800 text-slate-300'
                            : 'bg-red-50/80 border-red-200 text-slate-700'
                        }`}
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className={`flex items-center gap-4 pt-4 border-t ${
                    theme === 'dark' ? 'border-slate-800/80' : 'border-red-100'
                  }`}>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 text-xs sm:text-sm font-semibold transition-colors ${
                        theme === 'dark' ? 'text-slate-300 hover:text-white' : 'text-slate-700 hover:text-red-600'
                      }`}
                    >
                      <FaGithub className="text-lg" />
                      <span>Source Code</span>
                    </a>
                    <a
                      href={project.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 text-xs sm:text-sm font-semibold transition-colors ml-auto ${
                        theme === 'dark' ? 'text-purple-400 hover:text-purple-300' : 'text-red-600 hover:text-rose-600'
                      }`}
                    >
                      <span>Live Preview</span>
                      <FaExternalLinkAlt className="text-xs" />
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Projects;
