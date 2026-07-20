import React from 'react';
import { motion } from 'framer-motion';
import { Download } from "lucide-react";

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <section className="relative min-h-[80vh] flex flex-col-reverse md:flex-row items-center justify-between px-6 md:px-20 overflow-hidden">

      <div className="absolute top-10 left-0 w-96 h-96 bg-blue-500/10 dark:bg-blue-500/20 rounded-full filter blur-[100px] animate-pulse"></div>
      <div className="absolute bottom-10 right-0 w-[30rem] h-[30rem] bg-purple-500/10 dark:bg-purple-500/20 rounded-full filter blur-[120px] animate-pulse delay-1000"></div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center md:text-left max-w-2xl mt-12 md:mt-0"
      >
        <motion.div variants={itemVariants}>
          <span className="inline-flex items-center gap-2 px-4 py-2 mb-6 text-xs font-bold tracking-[0.2em] text-blue-700 uppercase bg-blue-50 dark:bg-blue-500/10 dark:text-blue-300 rounded-full border border-blue-100 dark:border-blue-500/20 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            Available for Hire
          </span>
        </motion.div>

        <motion.h1 variants={itemVariants} className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tighter leading-[1.1] text-gray-900 dark:text-white">
          Hi, I’m <br />
          <span className="bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 bg-clip-text text-transparent drop-shadow-sm">
            Sonali Tandel
          </span>
        </motion.h1>

        <motion.p variants={itemVariants} className="mt-6 text-lg md:text-xl text-gray-600 dark:text-gray-400 leading-relaxed max-w-xl mx-auto md:mx-0">
          I'm a <span className="font-bold text-gray-900 dark:text-gray-200">Full-Stack Developer</span> focused on building practical, scalable, and high-performance web applications.
        </motion.p>

        <motion.div variants={itemVariants} className="mt-10 flex flex-wrap justify-center md:justify-start gap-5">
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
            download="Sonali_Tandel_Resume.pdf"
            className="w-14 h-14 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-lg flex items-center justify-center text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
          >
            <Download size={24} />
          </motion.a>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="relative group mt-10 md:mt-0"
      >
        <div className="absolute -inset-4 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-[2.5rem] blur-2xl opacity-20 group-hover:opacity-40 transition duration-700"></div>

        <div className="relative">
          <div className="relative w-64 h-80 md:w-[22rem] md:h-[28rem] overflow-hidden rounded-[2rem] border border-white/20 dark:border-white/10 bg-gray-100 dark:bg-[#111] shadow-2xl z-10">
            <img
              src="/assets/profile.jpeg"
              alt="Sonali Tandel"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          </div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="absolute -bottom-6 -left-6 z-20 bg-white dark:bg-gray-800 px-6 py-3 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 transform group-hover:-translate-y-2 transition-transform duration-500"
          >
            <p className="text-xs font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 uppercase">
              MERN Developer
            </p>
          </motion.div>

          <div className="absolute -top-6 -right-6 w-24 h-24 bg-yellow-400/90 dark:bg-yellow-500 rounded-full blur-sm -z-10 hidden md:block animate-pulse duration-3000"></div>
        </div>
      </motion.div>

    </section>
  );
};

export default Hero;