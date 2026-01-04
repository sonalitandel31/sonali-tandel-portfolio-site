import React from 'react';
import { motion } from 'framer-motion';
import projects from '../data/projects';
import ProjectCard from './ProjectCard';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Projects = () => {
  const { ref, controls } = useScrollAnimation();

  return (
    <section
      ref={ref}
      id="projects"
      className="py-24 px-6 bg-white dark:bg-[#080808] transition-colors duration-500 overflow-hidden"
    >
      <div className="container mx-auto max-w-6xl">
        
        {/* Refined Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={controls}
              className="text-blue-600 font-mono text-[10px] uppercase tracking-[0.4em] mb-2 font-bold"
            >
              Portfolio
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={controls}
              className="text-4xl md:text-5xl font-bold dark:text-white tracking-tight"
            >
              Featured <span className="text-gray-400 font-light">Projects</span>
            </motion.h2>
          </div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={controls}
            className="hidden md:block text-right text-xs text-gray-400 font-mono uppercase tracking-widest"
          >
            Built with Passion <br /> & Precision
          </motion.div>
        </div>

        {/* Standard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              controls={controls}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;