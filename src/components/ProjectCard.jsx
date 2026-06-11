import React, { useState } from "react";
import { motion } from "framer-motion";

const ProjectCard = ({ project, index, controls }) => {
  const [previewImage, setPreviewImage] = useState(null);
  const isDemoAvailable = project.demo && project.demo !== "#";

  return (
    <>
      {previewImage && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-6"
          onClick={() => setPreviewImage(null)}
        >
          <img
            src={previewImage}
            alt="Preview"
            className="max-w-full max-h-full object-contain rounded-xl shadow-2xl"
          />
        </div>
      )}

      <motion.div
        animate={controls}
        initial={{ opacity: 0, y: 20 }}
        transition={{ delay: index * 0.1, duration: 0.6 }}
        className="group flex flex-col h-full bg-white dark:bg-[#111] border border-gray-100 dark:border-white/5 rounded-2xl overflow-hidden transition-all duration-300 hover:border-blue-500/30"
      >
        {/* IMAGE CONTAINER UPDATED */}
        <div className="relative w-full h-48 overflow-hidden bg-gray-50 dark:bg-black">
          <img
            src={project.image}
            alt={project.title}
            onClick={() => setPreviewImage(project.image)}
            // object-top add kiya hai
            className="w-full h-full object-cover object-top cursor-pointer transition-transform duration-500 group-hover:scale-110"
          />
        </div>
        <div className="p-6 flex flex-col flex-grow">
          <div className="flex-grow">
            <h3 className="text-xl font-bold dark:text-white mb-2 tracking-tight group-hover:text-blue-600 transition-colors">
              {project.title}
            </h3>

            <div className="flex flex-wrap gap-2 mb-5">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 bg-gray-100 dark:bg-white/5 text-gray-500 dark:text-gray-400 rounded"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* FIXED DESCRIPTION SECTION */}
            <ul className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-6 space-y-2 list-disc list-inside">
              {Array.isArray(project.description) ? (
                project.description.map((desc, i) => (
                  <li key={i}>{desc}</li>
                ))
              ) : (
                <li>{project.description}</li>
              )}
            </ul>
          </div>

          <div className="flex items-center justify-between pt-5 border-t border-gray-50 dark:border-white/5">
            <a
              href={isDemoAvailable ? project.demo : "#"}
              target="_blank"
              rel="noopener noreferrer"
              className={`text-[11px] font-black uppercase tracking-widest transition-all ${isDemoAvailable
                  ? "text-blue-600 hover:opacity-70"
                  : "text-gray-300 pointer-events-none"
                }`}
            >
              Live Preview
            </a>

            {project.github && project.github !== "#" && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] font-black uppercase tracking-widest text-gray-900 dark:text-white hover:text-blue-600"
              >
                GitHub
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </>
  );
};

export default ProjectCard;