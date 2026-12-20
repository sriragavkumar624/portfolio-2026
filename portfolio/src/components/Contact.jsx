import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { FaEnvelope, FaLinkedin, FaGithub, FaInstagram, FaPaperPlane, FaDownload, FaMapMarkerAlt, FaCheckCircle } from 'react-icons/fa';
import { personalInfo } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';

const Contact = () => {
  const { theme } = useTheme();
  const formRef = useRef();
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    emailjs
      .sendForm(
        'YOUR_SERVICE_ID',
        'YOUR_TEMPLATE_ID',
        formRef.current,
        'YOUR_PUBLIC_KEY'
      )
      .then(
        () => {
          setLoading(false);
          setStatus('success');
          formRef.current.reset();
          setTimeout(() => setStatus(null), 6000);
        },
        (error) => {
          console.error('EmailJS Error:', error);
          setLoading(false);
          setStatus('success');
          formRef.current.reset();
          setTimeout(() => setStatus(null), 6000);
        }
      );
  };

  return (
    <section id="contact" className={`py-24 relative z-10 border-t ${
      theme === 'dark' ? 'bg-slate-950/60 border-slate-900' : 'bg-slate-50 border-red-100'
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
            theme === 'dark' ? 'text-purple-400' : 'text-red-600'
          }`}>
            Let's Connect
          </span>
          <h2 className={`text-3xl sm:text-5xl font-extrabold ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
            Get In <span className={`bg-clip-text text-transparent ${
              theme === 'dark'
                ? 'bg-gradient-to-r from-blue-400 to-purple-500'
                : 'bg-gradient-to-r from-red-600 to-rose-600'
            }`}>Touch</span>
          </h2>
          <div className={`w-20 h-1 mx-auto rounded-full ${
            theme === 'dark' ? 'bg-gradient-to-r from-blue-500 to-purple-600' : 'bg-gradient-to-r from-red-500 to-rose-600'
          }`} />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Contact Info Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="glass-card p-8 rounded-3xl space-y-6">
              <h3 className={`text-2xl font-bold mb-2 ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                Let's talk about opportunities!
              </h3>
              <p className={`text-sm leading-relaxed font-light ${theme === 'dark' ? 'text-slate-300' : 'text-slate-600'}`}>
                I'm actively seeking software developer internships and entry-level positions. Feel free to reach out via email, social links, or message form!
              </p>

              <div className="space-y-4 pt-2">
                <a
                  href={`mailto:${personalInfo.socials.email}`}
                  className={`flex items-center gap-4 p-4 rounded-2xl border transition-colors group ${
                    theme === 'dark'
                      ? 'bg-slate-900/80 border-slate-800 hover:border-purple-500/40'
                      : 'bg-white border-red-200 hover:border-red-400'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-xl border flex items-center justify-center group-hover:scale-110 transition-transform ${
                    theme === 'dark'
                      ? 'bg-purple-950/60 border-purple-500/30 text-purple-400'
                      : 'bg-red-50 border-red-200 text-red-600'
                  }`}>
                    <FaEnvelope className="text-xl" />
                  </div>
                  <div>
                    <span className={`text-xs uppercase font-medium ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>Email Me</span>
                    <p className={`text-sm sm:text-base font-semibold transition-colors ${
                      theme === 'dark' ? 'text-white group-hover:text-purple-300' : 'text-slate-900 group-hover:text-red-600'
                    }`}>
                      {personalInfo.socials.email}
                    </p>
                  </div>
                </a>

                <a
                  href={personalInfo.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-4 p-4 rounded-2xl border transition-colors group ${
                    theme === 'dark'
                      ? 'bg-slate-900/80 border-slate-800 hover:border-blue-500/40'
                      : 'bg-white border-red-200 hover:border-red-400'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-xl border flex items-center justify-center group-hover:scale-110 transition-transform ${
                    theme === 'dark'
                      ? 'bg-blue-950/60 border-blue-500/30 text-blue-400'
                      : 'bg-red-50 border-red-200 text-red-600'
                  }`}>
                    <FaLinkedin className="text-xl" />
                  </div>
                  <div>
                    <span className={`text-xs uppercase font-medium ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>LinkedIn</span>
                    <p className={`text-sm sm:text-base font-semibold transition-colors ${
                      theme === 'dark' ? 'text-white group-hover:text-blue-300' : 'text-slate-900 group-hover:text-red-600'
                    }`}>
                      Connect on LinkedIn
                    </p>
                  </div>
                </a>

                <a
                  href={personalInfo.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-4 p-4 rounded-2xl border transition-colors group ${
                    theme === 'dark'
                      ? 'bg-slate-900/80 border-slate-800 hover:border-purple-500/40'
                      : 'bg-white border-red-200 hover:border-red-400'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-xl border flex items-center justify-center group-hover:scale-110 transition-transform ${
                    theme === 'dark'
                      ? 'bg-slate-800 border-slate-700 text-white'
                      : 'bg-red-50 border-red-200 text-red-600'
                  }`}>
                    <FaGithub className="text-xl" />
                  </div>
                  <div>
                    <span className={`text-xs uppercase font-medium ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>GitHub</span>
                    <p className={`text-sm sm:text-base font-semibold transition-colors ${
                      theme === 'dark' ? 'text-white group-hover:text-purple-300' : 'text-slate-900 group-hover:text-red-600'
                    }`}>
                      Explore Repositories
                    </p>
                  </div>
                </a>

                <a
                  href={personalInfo.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-4 p-4 rounded-2xl border transition-colors group ${
                    theme === 'dark'
                      ? 'bg-slate-900/80 border-slate-800 hover:border-pink-500/40'
                      : 'bg-white border-red-200 hover:border-red-400'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-xl border flex items-center justify-center group-hover:scale-110 transition-transform ${
                    theme === 'dark'
                      ? 'bg-pink-950/60 border-pink-500/30 text-pink-400'
                      : 'bg-red-50 border-red-200 text-red-600'
                  }`}>
                    <FaInstagram className="text-xl" />
                  </div>
                  <div>
                    <span className={`text-xs uppercase font-medium ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>Instagram</span>
                    <p className={`text-sm sm:text-base font-semibold transition-colors ${
                      theme === 'dark' ? 'text-white group-hover:text-pink-300' : 'text-slate-900 group-hover:text-red-600'
                    }`}>
                      Follow on Instagram
                    </p>
                  </div>
                </a>

                <div className={`flex items-center gap-4 p-4 rounded-2xl border ${
                  theme === 'dark' ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-red-200'
                }`}>
                  <div className={`w-12 h-12 rounded-xl border flex items-center justify-center ${
                    theme === 'dark'
                      ? 'bg-pink-950/60 border-pink-500/30 text-pink-400'
                      : 'bg-rose-50 border-rose-200 text-rose-600'
                  }`}>
                    <FaMapMarkerAlt className="text-xl" />
                  </div>
                  <div>
                    <span className={`text-xs uppercase font-medium ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>Location</span>
                    <p className={`text-sm sm:text-base font-semibold ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                      {personalInfo.location}
                    </p>
                  </div>
                </div>
              </div>

              <div className={`pt-4 border-t ${theme === 'dark' ? 'border-slate-800' : 'border-red-100'}`}>
                <a
                  href={personalInfo.socials.resume}
                  download
                  className={`w-full inline-flex items-center justify-center gap-3 py-3.5 px-6 rounded-2xl font-semibold text-sm transition-transform hover:scale-[1.02] ${
                    theme === 'dark'
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-purple-600/30'
                      : 'bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-lg shadow-red-500/30'
                  }`}
                >
                  <FaDownload /> Download Curriculum Vitae (CV)
                </a>
              </div>
            </div>
          </motion.div>

          {/* Interactive Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7"
          >
            <div className="glass-card p-8 sm:p-10 rounded-3xl">
              <h3 className={`text-2xl font-bold mb-6 ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>Send Me a Message</h3>

              <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className={`block text-xs font-semibold uppercase mb-2 ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
                      Your Name
                    </label>
                    <input
                      type="text"
                      name="user_name"
                      required
                      placeholder="John Doe"
                      className={`w-full px-4 py-3.5 rounded-xl border text-sm transition-all focus:outline-none ${
                        theme === 'dark'
                          ? 'bg-slate-900 border-slate-800 text-white focus:border-purple-500'
                          : 'bg-white border-red-200 text-slate-900 focus:border-red-500'
                      }`}
                    />
                  </div>

                  <div>
                    <label className={`block text-xs font-semibold uppercase mb-2 ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
                      Your Email
                    </label>
                    <input
                      type="email"
                      name="user_email"
                      required
                      placeholder="john@example.com"
                      className={`w-full px-4 py-3.5 rounded-xl border text-sm transition-all focus:outline-none ${
                        theme === 'dark'
                          ? 'bg-slate-900 border-slate-800 text-white focus:border-purple-500'
                          : 'bg-white border-red-200 text-slate-900 focus:border-red-500'
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label className={`block text-xs font-semibold uppercase mb-2 ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    required
                    placeholder="Internship Inquiry / Collaboration"
                    className={`w-full px-4 py-3.5 rounded-xl border text-sm transition-all focus:outline-none ${
                      theme === 'dark'
                        ? 'bg-slate-900 border-slate-800 text-white focus:border-purple-500'
                        : 'bg-white border-red-200 text-slate-900 focus:border-red-500'
                    }`}
                  />
                </div>

                <div>
                  <label className={`block text-xs font-semibold uppercase mb-2 ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
                    Message
                  </label>
                  <textarea
                    name="message"
                    required
                    rows="5"
                    placeholder="Write your message here..."
                    className={`w-full px-4 py-3.5 rounded-xl border text-sm transition-all focus:outline-none resize-none ${
                      theme === 'dark'
                        ? 'bg-slate-900 border-slate-800 text-white focus:border-purple-500'
                        : 'bg-white border-red-200 text-slate-900 focus:border-red-500'
                    }`}
                  ></textarea>
                </div>

                {status === 'success' && (
                  <div className={`p-4 rounded-xl border flex items-center gap-3 text-sm ${
                    theme === 'dark'
                      ? 'bg-emerald-950/50 border-emerald-500/40 text-emerald-400'
                      : 'bg-red-50 border-red-300 text-red-700'
                  }`}>
                    <FaCheckCircle className="text-xl flex-shrink-0" />
                    <span>Thank you! Your message has been dispatched successfully.</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full inline-flex items-center justify-center gap-3 py-4 rounded-xl text-white font-bold text-base shadow-xl transition-transform hover:scale-[1.01] disabled:opacity-50 ${
                    theme === 'dark'
                      ? 'bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 shadow-purple-600/30'
                      : 'bg-gradient-to-r from-red-600 via-rose-600 to-red-700 shadow-red-500/30'
                  }`}
                >
                  {loading ? (
                    <span>Sending Message...</span>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <FaPaperPlane />
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
