import React from "react";
import { motion } from "framer-motion";
import { skills } from "../data/skills";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

const Skills = () => {
  const { ref, controls } = useScrollAnimation();

  return (
    <section
      ref={ref}
      id="skills"
      className="py-32 px-6 bg-white dark:bg-[#050505] transition-colors duration-500 overflow-hidden"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 border-b border-gray-100 dark:border-white/5 pb-6">
          <div className="max-w-xl">
            <motion.span
              initial={{ opacity: 0 }}
              animate={controls}
              className="text-blue-600 font-mono text-xs uppercase tracking-[0.5em] mb-4 block font-bold"
            >
              Expertise
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={controls}
              className="text-5xl md:text-5xl font-black dark:text-white tracking-tighter"
            >
              TECHNICAL <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500 italic font-light">INVENTORY.</span>
            </motion.h2>
          </div>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={controls}
            className="text-gray-400 dark:text-gray-500 text-sm font-mono mt-6 md:mt-0 max-w-[200px] leading-relaxed"
          >
            // Specialized in MERN Stack, PHP, and System Architecture.
          </motion.p>
        </div>

        <div className="space-y-32">
          {Object.entries(skills).map(([category, items], categoryIndex) => (
            <div key={category} className="relative">
              <div className="hidden lg:block absolute -left-16 top-0 origin-top-left -rotate-90">
                <span className="text-[10px] font-black uppercase tracking-[0.5em] text-gray-200 dark:text-white/5 whitespace-nowrap">
                  {category} — CATEGORY_0{categoryIndex + 1}
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                
                <div className="lg:col-span-3">
                  <motion.h3
                    initial={{ opacity: 0, x: -20 }}
                    animate={controls}
                    className="text-2xl font-black dark:text-white mb-2 tracking-tighter uppercase"
                  >
                    {category}
                  </motion.h3>
                  <div className="h-1 w-12 bg-blue-600 rounded-full mb-4"></div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 font-medium leading-relaxed">
                    Proven experience in {category.toLowerCase()} technologies to build robust and scalable systems.
                  </p>
                </div>

                <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                  {items.map((skill, index) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={controls}
                      transition={{ delay: index * 0.05 }}
                      whileHover={{ y: -5 }}
                      className="group relative bg-[#f9f9f9] dark:bg-[#0c0c0c] p-8 rounded-[2rem] border border-transparent hover:border-blue-600/20 dark:hover:border-blue-500/20 transition-all duration-500"
                    >
                      <div className="absolute top-0 right-0 w-24 h-24 bg-blue-600/5 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>

                      <div className="relative z-10">
                        <div className="flex justify-between items-center mb-8">
                           <h4 className="text-lg font-bold dark:text-white group-hover:text-blue-600 transition-colors tracking-tight">
                            {skill.name}
                          </h4>
                          <span className="text-[10px] font-mono text-gray-300 dark:text-white/10">
                            /0{index + 1}
                          </span>
                        </div>

                        <div className="space-y-3">
                          <div className="flex justify-between items-end">
                            <span className="text-[9px] font-black uppercase tracking-[0.2em] text-gray-400">Level</span>
                            <span className="text-sm font-mono font-bold dark:text-white">{skill.level}%</span>
                          </div>
                          <div className="relative h-[4px] w-full bg-gray-200 dark:bg-white/5 rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={controls ? { width: `${skill.level}%` } : { width: 0 }}
                              transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                              className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-600 to-cyan-400 rounded-full"
                            />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;