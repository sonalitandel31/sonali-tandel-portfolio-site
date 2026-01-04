import React, { useContext } from 'react';
import { ThemeContext } from '../App';
import { motion, AnimatePresence } from 'framer-motion';
import { HiSun, HiMoon } from 'react-icons/hi2'; // Modern, bold icons

const ThemeToggle = () => {
  const { darkMode, toggleTheme } = useContext(ThemeContext);

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle Theme"
      className="relative flex items-center w-16 h-8 bg-gray-100 dark:bg-[#1a1a1a] border border-gray-200 dark:border-white/10 rounded-full p-1 transition-colors duration-500 focus:outline-none group shadow-sm"
    >
      <motion.div
        animate={{
          x: darkMode ? 32 : 0,
          backgroundColor: darkMode ? "#050505" : "#ffffff",
        }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        className="z-10 w-6 h-6 rounded-full shadow-lg flex items-center justify-center border border-gray-100 dark:border-white/5"
      >
        <AnimatePresence mode="wait" initial={false}>
          {darkMode ? (
            <motion.div
              key="moon"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <HiMoon className="w-4 h-4 text-blue-400" />
            </motion.div>
          ) : (
            <motion.div
              key="sun"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <HiSun className="w-4 h-4 text-orange-500" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <div className="absolute inset-0 flex justify-between items-center px-2 pointer-events-none">
        <HiSun className={`w-4 h-4 transition-opacity duration-300 ${darkMode ? 'opacity-20' : 'opacity-0'}`} />
        <HiMoon className={`w-4 h-4 transition-opacity duration-300 ${darkMode ? 'opacity-0' : 'opacity-20'}`} />
      </div>

      <div className="absolute inset-0 rounded-full group-hover:ring-4 ring-blue-500/10 transition-all duration-300" />
    </button>
  );
};

export default ThemeToggle;


/* 
import React, { useContext } from 'react';
import { ThemeContext } from '../App';
import { motion } from 'framer-motion';

const ThemeToggle = () => {
  const { darkMode, toggleTheme } = useContext(ThemeContext);

  return (
    <button
      onClick={toggleTheme}
      className="group relative flex items-center w-12 h-6 bg-gray-200 dark:bg-white/10 rounded-full transition-all duration-500 focus:outline-none"
    >
      <motion.div
        className={`z-10 w-4 h-4 rounded-full shadow-md ml-1`}
        animate={{
          x: darkMode ? 24 : 0,
          backgroundColor: darkMode ? "#3b82f6" : "#ffffff", 
        }}
        transition={{ 
          type: "spring", 
          stiffness: 400, 
          damping: 25 
        }}
      >
        {darkMode && (
          <div className="absolute inset-0 rounded-full bg-blue-400 blur-[6px] opacity-50 animate-pulse" />
        )}
      </motion.div>

      <div className="absolute inset-0 flex justify-between items-center px-2">
        <div className={`w-0.5 h-0.5 rounded-full transition-all ${darkMode ? 'bg-white/10' : 'bg-gray-400'}`} />
        <div className={`w-0.5 h-0.5 rounded-full transition-all ${darkMode ? 'bg-blue-400' : 'bg-gray-400/20'}`} />
      </div>

      <div className="absolute -inset-1 rounded-full border border-blue-500/0 group-hover:border-blue-500/10 transition-all duration-300" />
    </button>
  );
};

export default ThemeToggle;

 */