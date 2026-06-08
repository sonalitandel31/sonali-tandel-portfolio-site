import React from "react";
import { motion } from "framer-motion";
import experiences from "../data/experience";

const Experience = () => {
  return (
    <section id="experience" className="py-32 px-6 bg-gray-50 dark:bg-[#050505] transition-colors duration-500">
      <div className="container mx-auto max-w-6xl">
        
        <div className="mb-16">
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-blue-600 font-mono text-xs uppercase tracking-[0.4em] mb-4"
          >
            Professional Journey
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 dark:text-white"
          >
            Where I've <span className="text-gray-400 font-light italic">Worked</span>
          </motion.h2>
        </div>

        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className="relative pl-8 md:pl-0"
            >
              <div className="md:hidden absolute left-0 top-2 bottom-0 w-[2px] bg-blue-600/20"></div>
              <div className="md:hidden absolute left-[-4px] top-2 w-2.5 h-2.5 rounded-full bg-blue-600 ring-4 ring-white dark:ring-[#050505]"></div>

              <div className="flex flex-col md:flex-row gap-6 md:gap-12 group bg-white dark:bg-[#111] p-8 rounded-2xl border border-gray-100 dark:border-white/5 hover:border-blue-500/30 transition-all duration-300 shadow-sm hover:shadow-xl">
                
                <div className="md:w-1/3 flex-shrink-0">
                  <p className="text-sm font-mono text-blue-600 dark:text-blue-400 mb-2">
                    {exp.duration}
                  </p>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                    {exp.company}
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400 font-medium text-sm">
                    {exp.role}
                  </p>
                </div>

                <div className="md:w-2/3">
                  <ul className="space-y-3 mb-6">
                    {exp.description.map((item, i) => (
                      <li key={i} className="text-gray-600 dark:text-gray-400 text-sm md:text-base leading-relaxed flex items-start">
                        <span className="text-blue-600 mr-3 mt-1.5 opacity-50">▹</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {exp.tech.map((techItem, i) => (
                      <span
                        key={i}
                        className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-300 rounded-full transition-colors group-hover:bg-blue-50 dark:group-hover:bg-blue-900/20 group-hover:text-blue-600 dark:group-hover:text-blue-300"
                      >
                        {techItem}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Experience;