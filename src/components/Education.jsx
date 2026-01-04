import React from 'react';
import { motion } from 'framer-motion';
import education from '../data/education';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Education = () => {
  const { ref, controls } = useScrollAnimation();

  return (
    <section
      ref={ref}
      id="education"
      className="py-24 px-6 bg-white dark:bg-[#080808] transition-colors duration-500"
    >
      <div className="container mx-auto max-w-5xl">
        
        <div className="mb-16 md:mb-20">
          <motion.span 
            animate={controls}
            initial={{ opacity: 0 }}
            className="text-blue-600 font-mono text-xs uppercase tracking-[0.4em]"
          >
            Academic Path
          </motion.span>
          <motion.h2
            animate={controls}
            initial={{ opacity: 0, y: 20 }}
            className="text-4xl md:text-6xl font-bold mt-2 dark:text-white tracking-tighter"
          >
            Education<span className="text-blue-600">.</span>
          </motion.h2>
        </div>

        <div className="relative border-l border-gray-100 dark:border-white/10 ml-4 md:ml-8">
          {education.map((item, index) => (
            <motion.div
              key={index}
              animate={controls}
              initial={{ opacity: 0, x: -20 }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
              className="mb-12 ml-8 relative"
            >
              <div className="absolute -left-[41px] top-1.5 w-5 h-5 rounded-full bg-white dark:bg-[#080808] border-2 border-blue-600 z-10">
                <div className="w-2 h-2 rounded-full bg-blue-600 m-auto mt-0.5 animate-pulse"></div>
              </div>

              <div className="group relative">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                  <span className="text-xs font-bold font-mono text-blue-600 uppercase tracking-widest bg-blue-50 dark:bg-blue-600/10 px-3 py-1 rounded-full w-fit">
                    {item.year}
                  </span>
                  {item.grade && (
                    <span className="text-sm font-medium text-gray-400 dark:text-gray-500">
                      Result: <span className="text-gray-900 dark:text-white font-bold">{item.grade}</span>
                    </span>
                  )}
                </div>

                <h3 className="text-2xl md:text-3xl font-bold dark:text-white mb-2 group-hover:text-blue-600 transition-colors">
                  {item.degree}
                </h3>

                <p className="text-lg text-gray-500 dark:text-gray-400 font-medium max-w-2xl">
                  {item.institution}
                </p>
                
                <div className="absolute -left-12 top-0 h-full w-1 bg-blue-600 scale-y-0 group-hover:scale-y-100 transition-transform origin-top duration-300"></div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 h-[1px] w-full bg-gradient-to-r from-blue-600/50 to-transparent"></div>
      </div>
    </section>
  );
};

export default Education;