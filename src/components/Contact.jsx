import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const { ref, controls } = useScrollAnimation();
  const [isSending, setIsSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = (data) => {
    setIsSending(true);
    setServerError(null);

    const serviceID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    const templateParams = {
      from_name: data.name,
      from_email: data.email,
      message: data.message,
      to_name: 'Sonali Tandel',
      subject: `Portfolio Contact - ${data.name}`,
    };

    emailjs
      .send(serviceID, templateID, templateParams, publicKey)
      .then(() => {
        setSubmitted(true);
        reset();
        setTimeout(() => setSubmitted(false), 5000);
      })
      .catch(() => {
        setServerError('Failed to send message. Please try again.');
        setTimeout(() => setServerError(null), 6000);
      })
      .finally(() => setIsSending(false));
  };

  return (
    <section
      ref={ref}
      id="contact"
      className="py-16 sm:py-24 px-4 sm:px-6 bg-[#fafafa] dark:bg-[#080808] transition-colors duration-500 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        {/* Grid Layout: Column on mobile, Row on Large screens */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Left Side: Text Content */}
          <motion.div
            animate={controls}
            initial={{ opacity: 0, y: 20 }}
            className="space-y-6 sm:space-y-8 text-center lg:text-left"
          >
            <div>
              <span className="text-blue-600 font-mono text-xs uppercase tracking-[0.35em] font-bold block mb-4">
                Get In Touch
              </span>

              <h2 className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-black dark:text-white tracking-tight leading-[1.1] mb-6">
                Let’s Build <br />
                <span className="lg:inline">Something </span>
                <span className="text-blue-600 italic font-light tracking-normal">
                  Great.
                </span>
              </h2>

              <p className="text-base sm:text-lg text-gray-500 dark:text-gray-400 max-w-md mx-auto lg:mx-0 leading-relaxed">
                Whether you have a question or want to work together,
                feel free to reach out anytime. I'll get back to you as soon as possible!
              </p>
            </div>

            {/* Email Contact Detail */}
            <div className="flex items-center justify-center lg:justify-start gap-4 group">
              <div className="w-12 h-12 rounded-2xl bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 flex items-center justify-center text-blue-600 shadow-sm group-hover:rotate-12 transition-transform duration-300">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </div>

              <div className="text-left">
                <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">
                  Contact Email
                </p>
                <span className="text-sm sm:text-base font-semibold dark:text-gray-300 break-all">
                  tandelsonali31@gmail.com
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Form Card */}
          <motion.div
            animate={controls}
            initial={{ opacity: 0, scale: 0.95 }}
            className="relative w-full max-w-xl mx-auto lg:mx-0"
          >
            <div className="bg-white dark:bg-[#111] p-6 sm:p-8 md:p-10 rounded-[2.5rem] border border-gray-100 dark:border-white/10 shadow-2xl dark:shadow-none">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

                {/* Name Field */}
                <div className="space-y-1">
                  <input
                    {...register('name', { required: 'Name is required' })}
                    placeholder="Full Name"
                    disabled={isSending}
                    className="w-full p-4 rounded-xl bg-gray-50 dark:bg-white/5 border border-transparent focus:border-blue-600 focus:bg-white dark:focus:bg-transparent dark:text-white outline-none transition text-sm sm:text-base disabled:opacity-50"
                  />
                  {errors.name && (
                    <p className="text-red-500 text-[10px] ml-2 font-bold uppercase tracking-widest">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                {/* Email Field */}
                <div className="space-y-1">
                  <input
                    {...register('email', {
                      required: 'Email is required',
                      pattern: {
                        value: /^\S+@\S+$/i,
                        message: 'Invalid email address',
                      },
                    })}
                    placeholder="Email Address"
                    disabled={isSending}
                    className="w-full p-4 rounded-xl bg-gray-50 dark:bg-white/5 border border-transparent focus:border-blue-600 focus:bg-white dark:focus:bg-transparent dark:text-white outline-none transition text-sm sm:text-base disabled:opacity-50"
                  />
                  {errors.email && (
                    <p className="text-red-500 text-[10px] ml-2 font-bold uppercase tracking-widest">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                {/* Message Field */}
                <div className="space-y-1">
                  <textarea
                    {...register('message', { required: 'Message is required' })}
                    rows={4}
                    placeholder="Tell me about your project..."
                    disabled={isSending}
                    className="w-full p-4 rounded-xl bg-gray-50 dark:bg-white/5 border border-transparent focus:border-blue-600 focus:bg-white dark:focus:bg-transparent dark:text-white outline-none resize-none transition text-sm sm:text-base disabled:opacity-50"
                  />
                  {errors.message && (
                    <p className="text-red-500 text-[10px] ml-2 font-bold uppercase tracking-widest">
                      {errors.message.message}
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  disabled={isSending}
                  type="submit"
                  className={`w-full py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] sm:text-xs transition shadow-lg
                    ${isSending
                      ? 'bg-gray-400 text-white cursor-not-allowed'
                      : 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-600/20'
                    }`}
                >
                  {isSending ? 'Sending...' : 'Send Message'}
                </motion.button>

                {/* Status Messages Container */}
                <div className="min-h-[60px] flex items-center justify-center">
                  <AnimatePresence mode="wait">
                    {submitted && (
                      <motion.div
                        key="success"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="w-full bg-green-500/10 border border-green-500/20 p-4 rounded-xl text-green-600 text-center text-xs sm:text-sm font-bold flex items-center justify-center gap-2"
                      >
                        <span>✓</span> Message Sent Successfully
                      </motion.div>
                    )}

                    {serverError && (
                      <motion.div
                        key="error"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="w-full bg-red-500/10 border border-red-500/20 p-4 rounded-xl text-red-600 text-center text-xs sm:text-sm font-bold flex items-center justify-center gap-2"
                      >
                        <span>✕</span> {serverError}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;