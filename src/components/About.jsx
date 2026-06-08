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
                Full Stack Developer
              </span>{" "}
              specializing in the MERN stack. I enjoy building scalable, user-focused applications and architecting modular backend systems that power seamless digital experiences.
            </p>

            <p>
              My recent work focuses heavily on{" "}
              <span className="underline decoration-blue-600/30 underline-offset-4 text-gray-800 dark:text-gray-200">
                MongoDB, Express, React, and Node.js
              </span>
              . I have developed complex real-world platforms, including an Advanced Learning Management System with virtual classrooms and AI features, as well as a secure Team Content Management System built during my software engineering internship.
            </p>

            <p>
              I believe good software should be easy to use, highly secure (like implementing robust JWT authentication), and built with long-term scalability in mind. I actively focus on writing clean API routes and responsive UI components.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-10">
              {[
                {
                  label: "Frontend",
                  value: "React.js, Next.js, Tailwind CSS, HTML5",
                },
                {
                  label: "Backend",
                  value: "Node.js, Express.js, REST APIs",
                },
                {
                  label: "Database & Tools",
                  value: "MongoDB, MySQL, Git, Cloudinary",
                },
                {
                  label: "Core Focus",
                  value: "MERN Architecture, AI Integration, JWT Auth",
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
              Currently optimizing offline capabilities through Progressive Web Apps (PWAs) and exploring advanced AI-driven content generation workflows.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;