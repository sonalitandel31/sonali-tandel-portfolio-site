/* import React from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const About = () => {
  const { ref, controls } = useScrollAnimation();

  return (
    <section
      ref={ref}
      id="about"
      className="py-20 px-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 transition-colors duration-500"
    >
      <div className="container mx-auto max-w-4xl">
        
        <motion.h2
          animate={controls}
          initial={{ opacity: 0, y: 40 }}
          className="text-3xl font-bold mb-10 text-center"
        >
          About Me
        </motion.h2>
        <motion.div
          animate={controls}
          initial={{ opacity: 0, y: 40 }}
          className="text-lg leading-relaxed space-y-6"
        >
          <p>
            I am a <strong>Full-Stack Software Engineer</strong> with a strong
            interest in building scalable, user-friendly, and performance-driven
            web applications. I enjoy transforming real-world problems into
            clean, practical software solutions.
          </p>

          <p>
            My core expertise lies in <strong>frontend development</strong> using
            HTML, CSS, JavaScript, and React.js, combined with solid
            <strong> backend experience</strong> in Node.js, Express.js, and PHP.
            I have worked with both <strong>MongoDB</strong> and
            <strong> MySQL</strong> to design reliable and efficient data models.
          </p>

          <p>
            I have successfully developed projects such as an
            <strong> Online Learning Platform</strong>,
            <strong> Hospital Management System</strong>, and an
            <strong> Online Shopping Website</strong>. These projects reflect my
            focus on clean code, responsive design, and real-world usability.
          </p>

          <p>
            I am constantly learning new technologies, improving my problem-
            solving skills, and striving to write better, more maintainable
            code. I value clarity, simplicity, and long-term scalability in
            everything I build.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
 */

/* import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  const skills = [
    { category: "Frontend", items: ["React.js", "JavaScript", "Tailwind CSS", "HTML/CSS"] },
    { category: "Backend", items: ["Node.js", "Express", "PHP"] },
    { category: "Databases", items: ["MongoDB", "MySQL"] }
  ];

  return (
    <section 
      id="about" 
      className="py-24 px-6 bg-gray-50 dark:bg-gray-900 transition-colors duration-500"
    >
      <div className="container mx-auto max-w-5xl">
        
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:w-3/5"
          >
            <div className="inline-block px-3 py-1 mb-4 text-xs font-bold tracking-widest text-blue-600 uppercase bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400 rounded-lg">
              My Journey
            </div>
            
            <h2 className="text-4xl font-black mb-8 dark:text-white leading-tight">
              A curious developer building <br />
              <span className="text-blue-600">practical solutions.</span>
            </h2>

            <div className="space-y-6 text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
              <p>
                I am a <strong>Full-Stack Software Engineer</strong> who loves the challenge of turning ideas into reality. As a beginner, I focus deeply on understanding the fundamentals and writing <strong>clean, maintainable code</strong>.
              </p>

              <p>
                I’ve spent my time building real-world tools like a 
                <span className="text-gray-900 dark:text-white font-semibold"> Hospital Management System </span> 
                and an 
                <span className="text-gray-900 dark:text-white font-semibold"> E-commerce platform</span>. 
                These projects taught me how to handle data and create smooth user experiences.
              </p>

              <p className="p-4 bg-white dark:bg-gray-800 border-l-4 border-blue-600 rounded-r-xl shadow-sm italic">
                "I believe in building software that is simple to use and easy to scale."
              </p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:w-2/5 w-full bg-white dark:bg-gray-800 p-8 rounded-[2rem] shadow-xl border border-gray-100 dark:border-gray-700"
          >
            <h3 className="text-xl font-bold mb-8 dark:text-white flex items-center gap-2">
              <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
              Technical Toolbox
            </h3>

            <div className="space-y-8">
              {skills.map((skillGroup) => (
                <div key={skillGroup.category}>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">
                    {skillGroup.category}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {skillGroup.items.map((item) => (
                      <span 
                        key={item} 
                        className="px-4 py-2 bg-gray-50 dark:bg-gray-700/50 text-gray-700 dark:text-gray-300 rounded-xl text-sm font-medium border border-gray-100 dark:border-gray-600 hover:border-blue-500 transition-colors"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 pt-6 border-t border-gray-100 dark:border-gray-700 text-center">
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">Currently exploring:</p>
              <div className="flex justify-center gap-4 text-blue-600 dark:text-blue-400 font-bold text-sm">
                <span>TypeScript</span>
                <span>•</span>
                <span>Next.js</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About; */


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
          
          {/* Left Column */}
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

          {/* Right Column */}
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

            {/* Skills Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-10">
              {[
                {
                  label: "Frontend",
                  value: "React.js, JavaScript, Tailwind CSS",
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
