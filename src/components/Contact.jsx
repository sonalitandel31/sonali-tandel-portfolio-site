import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Contact = () => {
  const { ref, controls } = useScrollAnimation();
  const [submitted, setSubmitted] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const onSubmit = (data) => {
    console.log(data);
    setSubmitted(true);
    reset();
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section
      ref={ref}
      id="contact"
      className="py-24 px-6 bg-[#fafafa] dark:bg-[#080808] transition-colors duration-500 overflow-hidden"
    >
      <div className="container mx-auto max-w-5xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Left Side: Text & Info */}
          <motion.div
            animate={controls}
            initial={{ opacity: 0, x: -30 }}
            className="space-y-8"
          >
            <div>
              <span className="text-blue-600 font-mono text-xs uppercase tracking-[0.4em] mb-4 block">
                Get In Touch
              </span>
              <h2 className="text-5xl md:text-7xl font-black dark:text-white tracking-tighter mb-6">
                Let's Build <br /> Something <span className="text-blue-600 italic font-light tracking-normal">Great.</span>
              </h2>
              <p className="text-lg text-gray-500 dark:text-gray-400 max-w-sm leading-relaxed">
                I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
              </p>
            </div>

            {/* Quick Contact Info */}
            <div className="space-y-4 pt-4">
              <div className="flex items-center gap-4 text-gray-400">
                <div className="w-10 h-10 rounded-full bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 flex items-center justify-center text-blue-600 font-bold">@</div>
                <span className="text-sm font-medium dark:text-gray-300">tandelsonali31@gmail.com</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            animate={controls}
            initial={{ opacity: 0, x: 30 }}
            className="relative"
          >
            <div className="bg-white dark:bg-[#111] p-8 md:p-10 rounded-[2.5rem] border border-gray-100 dark:border-white/5 shadow-2xl shadow-gray-200/50 dark:shadow-none">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                
                <div className="space-y-2">
                  <input
                    {...register('name', { required: "Tell me your name" })}
                    placeholder="Full Name"
                    className="w-full bg-gray-50 dark:bg-white/5 border border-transparent focus:border-blue-600 focus:bg-white dark:focus:bg-transparent p-4 rounded-2xl outline-none transition-all dark:text-white"
                  />
                  {errors.name && <p className="text-red-500 text-[10px] font-bold uppercase ml-2 tracking-widest">{errors.name.message}</p>}
                </div>

                <div className="space-y-2">
                  <input
                    {...register('email', {
                      required: "Email is required",
                      pattern: { value: /^\S+@\S+$/i, message: "Invalid email" }
                    })}
                    placeholder="Email Address"
                    className="w-full bg-gray-50 dark:bg-white/5 border border-transparent focus:border-blue-600 focus:bg-white dark:focus:bg-transparent p-4 rounded-2xl outline-none transition-all dark:text-white"
                  />
                  {errors.email && <p className="text-red-500 text-[10px] font-bold uppercase ml-2 tracking-widest">{errors.email.message}</p>}
                </div>

                <div className="space-y-2">
                  <textarea
                    {...register('message', { required: "Message is required" })}
                    placeholder="Your Message"
                    rows={4}
                    className="w-full bg-gray-50 dark:bg-white/5 border border-transparent focus:border-blue-600 focus:bg-white dark:focus:bg-transparent p-4 rounded-2xl outline-none transition-all dark:text-white resize-none"
                  ></textarea>
                  {errors.message && <p className="text-red-500 text-[10px] font-bold uppercase ml-2 tracking-widest">{errors.message.message}</p>}
                </div>

                <motion.button
                  whileTap={{ scale: 0.95 }}
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black uppercase tracking-[0.2em] text-xs py-5 rounded-2xl shadow-lg shadow-blue-600/20 transition-all flex items-center justify-center gap-2"
                >
                  Send Message
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
                </motion.button>

                <AnimatePresence>
                  {submitted && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="bg-green-500/10 border border-green-500/20 p-4 rounded-xl text-green-500 text-center text-sm font-bold"
                    >
                      ✓ Message Sent Successfully
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;