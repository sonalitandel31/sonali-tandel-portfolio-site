import React from "react";
import { motion } from "framer-motion";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

const About = () => {
  const { ref, controls } = useScrollAnimation();

  return (
    <section
      ref={ref}
      id="about"
      className="py-32 px-6 bg-white dark:bg-[#050505] text-gray-900 dark:text-gray-100 transition-colors duration-500 overflow-hidden"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          <div className="lg:col-span-4">
            <motion.p
              animate={controls}
              initial={{ opacity: 0, x: -20 }}
              className="text-blue-600 font-mono text-xs uppercase tracking-[0.4em] mb-4"
            >
              About Me
            </motion.p>

            <motion.h2
              animate={controls}
              initial={{ opacity: 0, y: 20 }}
              className="text-5xl md:text-6xl font-bold tracking-tighter leading-none"
            >
              The Mind <br />
              Behind the{" "}
              <span className="text-gray-400 font-light italic">Code</span>
            </motion.h2>

            <div className="mt-12 h-1 w-20 bg-blue-600 rounded-full hidden lg:block"></div>
          </div>

          <motion.div
            animate={controls}
            initial={{ opacity: 0, y: 30 }}
            className="lg:col-span-8 space-y-8 text-lg md:text-xl font-medium text-gray-600 dark:text-gray-400 leading-relaxed"
          >
            <p className="text-gray-900 dark:text-white">
              I am a{" "}
              <span className="text-blue-600 font-semibold">
                Software Engineer
              </span>{" "}
              with a strong foundation in full-stack web development. I enjoy
              building reliable, user-focused applications while continuously
              improving my understanding of scalable systems and clean code
              practices.
            </p>

            <p>
              I primarily work with the{" "}
              <span className="underline decoration-blue-600/30 underline-offset-4 text-gray-800 dark:text-gray-200">
                MERN stack and PHP
              </span>
              , and have developed real-world projects such as an Online Learning
              Platform, Hospital Management System, and an E-commerce website.
              These experiences helped me strengthen my skills in API design,
              data handling, and responsive UI development.
            </p>

            <p>
              I believe good software should be easy to use, easy to maintain,
              and built with long-term scalability in mind. I actively focus on
              writing readable code and learning industry best practices through
              hands-on development.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-10">
              {[
                {
                  label: "Frontend",
                  value: "React.js, JavaScript, Bootstrap, Tailwind CSS",
                },
                {
                  label: "Backend",
                  value: "Node.js, Express.js, PHP",
                },
                {
                  label: "Database",
                  value: "MongoDB, MySQL",
                },
                {
                  label: "Focus",
                  value: "Clean Code, Practical UX, Learning Scalability",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="border-l-2 border-gray-100 dark:border-white/10 pl-4 py-2 hover:border-blue-600 transition-colors duration-300"
                >
                  <p className="text-[10px] uppercase tracking-widest text-blue-600 font-bold mb-1">
                    {item.label}
                  </p>
                  <p className="text-sm text-gray-800 dark:text-gray-200">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>

            <p className="text-sm text-gray-500 dark:text-gray-400 pt-6">
              Currently strengthening my skills in advanced React concepts,
              backend fundamentals, and modern development workflows.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
