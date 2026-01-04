import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="relative min-h-[80vh] flex flex-col-reverse md:flex-row items-center justify-between px-6 md:px-20 overflow-hidden">

      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/20 rounded-full filter blur-3xl animate-pulse"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-400/20 rounded-full filter blur-3xl animate-pulse delay-700"></div>

      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 text-center md:text-left max-w-2xl mt-10 md:mt-0"
      >
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="inline-block px-4 py-1.5 mb-4 text-sm font-medium tracking-wider text-blue-600 uppercase bg-blue-100 dark:bg-blue-900/30 dark:text-blue-300 rounded-full"
        >
          Available for Hire
        </motion.span>

        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight text-gray-900 dark:text-white">
          Hi, I’m <br />
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Sonali Tandel
          </span>
        </h1>

        <p className="mt-6 text-lg md:text-xl text-gray-600 dark:text-gray-400 leading-relaxed">
         I'm a <span className="font-semibold">Full-Stack Developer</span> focused on building practical, scalable web applications.
        </p>

        <div className="mt-10 flex flex-wrap justify-center md:justify-start gap-5">
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="/assets/resume.pdf"
            className="px-8 py-4 bg-gray-900 dark:bg-blue-600 text-white rounded-2xl font-bold shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 transition-all"
          >
            View Resume
          </motion.a>

          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="/assets/resume.pdf"
            download
            className="px-8 py-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700 rounded-2xl font-bold hover:bg-gray-50 dark:hover:bg-gray-700 transition-all shadow-sm"
          >
            Download CV
          </motion.a>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="relative group"
      >
        <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>

        <div className="relative group">
          <div className="absolute -inset-2 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-[2rem] blur-xl opacity-20 group-hover:opacity-50 transition duration-1000"></div>

          <div className="relative w-64 h-80 md:w-80 md:h-[450px] overflow-hidden rounded-[2rem] border border-white/10 bg-[#111] shadow-2xl">
            <img
              src="/assets/profile.jpeg"
              alt="Sonali Tandel"
              className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:rotate-2"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          </div>

          <div className="absolute -bottom-4 -right-4 bg-white dark:bg-gray-800 px-6 py-2 rounded-xl shadow-xl border border-gray-200 dark:border-gray-700 transform group-hover:-translate-y-2 transition-transform">
            <p className="text-xs font-bold tracking-widest text-blue-600 uppercase">Developer</p>
          </div>
        </div>

        <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-yellow-400 rounded-full -z-10 hidden md:block"></div>
      </motion.div>

    </section>
  );
};

export default Hero;