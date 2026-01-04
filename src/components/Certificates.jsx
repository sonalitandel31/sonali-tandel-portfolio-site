import React from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import certificates from '../data/certificates';

const Certificates = () => {
  const { ref, controls } = useScrollAnimation();

  return (
    <section
      ref={ref}
      id="certificates"
      className="py-24 px-6 bg-white dark:bg-[#050505] transition-colors duration-500 overflow-hidden"
    >
      <div className="container mx-auto max-w-5xl">
        
        <div className="flex flex-col mb-16">
          <motion.span 
            animate={controls}
            initial={{ opacity: 0 }}
            className="text-blue-600 font-mono text-xs uppercase tracking-[0.4em] mb-3"
          >
            Verified Achievements
          </motion.span>
          <motion.h2
            animate={controls}
            initial={{ opacity: 0, y: 20 }}
            className="text-4xl md:text-5xl font-black dark:text-white tracking-tighter"
          >
            Certifications<span className="text-blue-600">.</span>
          </motion.h2>
          <div className="w-12 h-1.5 bg-blue-600 mt-6 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {certificates.map((cert, index) => (
            <motion.div
              key={cert.id}
              animate={controls}
              initial={{ opacity: 0, y: 30 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative flex flex-col bg-gray-50 dark:bg-[#111] rounded-[2rem] border border-gray-100 dark:border-white/5 overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/10"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-white dark:bg-[#1a1a1a] p-4">
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-blue-600/0 group-hover:bg-blue-600/10 transition-colors duration-500"></div>
              </div>

              <div className="p-8 flex-1 flex flex-col">
                <div className="mb-6">
                  <h3 className="text-xl font-bold dark:text-white mb-2 leading-tight group-hover:text-blue-600 transition-colors">
                    {cert.title}
                  </h3>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
                    <p className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">
                      {cert.issuer}
                    </p>
                  </div>
                </div>

                <div className="mt-auto pt-6 border-t border-gray-100 dark:border-white/5 flex items-center justify-between">
                  <span className="text-xs font-mono text-gray-400">
                    {cert.date}
                  </span>
                  
                  {cert.link && (
                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-blue-600 hover:text-blue-400 transition-colors"
                    >
                      Verify 
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6m0 0v6m0-6L10 14"/>
                      </svg>
                    </a>
                  )}
                </div>
              </div>

              <div className="absolute top-0 right-0 w-20 h-20 bg-blue-600/5 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;