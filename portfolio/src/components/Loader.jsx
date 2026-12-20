import React from 'react';
import { motion } from 'framer-motion';
import { FaCode } from 'react-icons/fa';

const Loader = () => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background ambient glowing orb */}
      <div className="absolute w-72 h-72 bg-amber-500/20 rounded-full blur-3xl animate-pulse-slow" />

      {/* Center Animated Logo Badge */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 flex flex-col items-center space-y-4"
      >
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-amber-400 to-yellow-600 flex items-center justify-center text-neutral-950 shadow-xl shadow-amber-500/40 animate-bounce">
          <FaCode className="text-3xl" />
        </div>

        <h2 className="text-2xl font-bold bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-600 bg-clip-text text-transparent tracking-wider">
          A. SRI RAGAV KUMAR
        </h2>

        {/* Loading bar */}
        <div className="w-48 h-1 bg-neutral-900 rounded-full overflow-hidden border border-neutral-800">
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{ repeat: Infinity, duration: 1.2, ease: 'easeInOut' }}
            className="w-full h-full bg-gradient-to-r from-amber-300 via-yellow-500 to-amber-600 rounded-full"
          />
        </div>

        <span className="text-xs text-amber-400/70 font-mono tracking-widest uppercase pt-2">
          Loading Portfolio...
        </span>
      </motion.div>
    </motion.div>
  );
};

export default Loader;
