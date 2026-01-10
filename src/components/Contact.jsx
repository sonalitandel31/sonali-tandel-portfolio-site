import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const { ref, controls } = useScrollAnimation();
  const [isSending, setIsSending] = useState(false); 
  const [submitted, setSubmitted] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const onSubmit = (data) => {
    setIsSending(true);

    const serviceID = 'service_9ftzloe';
    const templateID = 'template_0yc7req'; 
    const publicKey = 'xX9Ki6nbtdHCuTJqm'; 

    const templateParams = {
      from_name: data.name,
      from_email: data.email,
      message: data.message,
      to_name: 'Sonali Tandel', 
    };

    emailjs.send(serviceID, templateID, templateParams, publicKey)
      .then((response) => {
        console.log('SUCCESS!', response.status, response.text);
        setSubmitted(true);
        reset();
        setTimeout(() => setSubmitted(false), 5000);
      })
      .catch((err) => {
        console.error('FAILED...', err);
        alert("Oops! Something went wrong. Please try again later.");
      })
      .finally(() => {
        setIsSending(false);
      });
  };

  return (
    <section ref={ref} id="contact" className="py-24 px-6 bg-[#fafafa] dark:bg-[#080808] transition-colors duration-500">
      <div className="container mx-auto max-w-5xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          <motion.div animate={controls} initial={{ opacity: 0, x: -30 }} className="space-y-8">
            <div>
              <span className="text-blue-600 font-mono text-xs uppercase tracking-[0.4em] mb-4 block font-bold">Get In Touch</span>
              <h2 className="text-5xl md:text-7xl font-black dark:text-white tracking-tighter mb-6 leading-none">
                Let's Build <br /> Something <span className="text-blue-600 italic font-light tracking-normal">Great.</span>
              </h2>
              <p className="text-lg text-gray-500 dark:text-gray-400 max-w-sm leading-relaxed">
                Whether you have a question or just want to say hi, my inbox is always open.
              </p>
            </div>
            <div className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-2xl bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 flex items-center justify-center text-blue-600 shadow-sm transition-transform group-hover:rotate-12">
                 <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold mb-0.5">Contact Email</p>
                <span className="text-sm font-semibold dark:text-gray-300">tandelsonali3105@gmail.com</span>
              </div>
            </div>
          </motion.div>

          <motion.div animate={controls} initial={{ opacity: 0, x: 30 }} className="relative">
            <div className="bg-white dark:bg-[#111] p-8 md:p-10 rounded-[2.5rem] border border-gray-100 dark:border-white/5 shadow-2xl dark:shadow-none">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                
                <div className="space-y-2">
                  <input
                    {...register('name', { required: "Name is required" })}
                    placeholder="Full Name"
                    disabled={isSending}
                    className="w-full bg-gray-50 dark:bg-white/5 border border-transparent focus:border-blue-600 focus:bg-white dark:focus:bg-transparent p-4 rounded-2xl outline-none transition-all dark:text-white disabled:opacity-50"
                  />
                  {errors.name && <p className="text-red-500 text-[10px] font-bold uppercase ml-2 tracking-widest">{errors.name.message}</p>}
                </div>

                <div className="space-y-2">
                  <input
                    {...register('email', { 
                        required: "Email is required",
                        pattern: { value: /^\S+@\S+$/i, message: "Invalid email address" }
                    })}
                    placeholder="Email Address"
                    disabled={isSending}
                    className="w-full bg-gray-50 dark:bg-white/5 border border-transparent focus:border-blue-600 focus:bg-white dark:focus:bg-transparent p-4 rounded-2xl outline-none transition-all dark:text-white disabled:opacity-50"
                  />
                  {errors.email && <p className="text-red-500 text-[10px] font-bold uppercase ml-2 tracking-widest">{errors.email.message}</p>}
                </div>

                <div className="space-y-2">
                  <textarea
                    {...register('message', { required: "Message is required" })}
                    placeholder="Tell me about your project..."
                    rows={4}
                    disabled={isSending}
                    className="w-full bg-gray-50 dark:bg-white/5 border border-transparent focus:border-blue-600 focus:bg-white dark:focus:bg-transparent p-4 rounded-2xl outline-none transition-all dark:text-white resize-none disabled:opacity-50"
                  ></textarea>
                  {errors.message && <p className="text-red-500 text-[10px] font-bold uppercase ml-2 tracking-widest">{errors.message.message}</p>}
                </div>

                <motion.button
                  whileTap={{ scale: 0.98 }}
                  disabled={isSending}
                  type="submit"
                  className={`w-full py-5 rounded-2xl flex items-center justify-center gap-3 transition-all font-black uppercase tracking-[0.2em] text-xs shadow-lg 
                    ${isSending ? 'bg-gray-400 cursor-not-allowed text-white' : 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-600/20'}
                  `}
                >
                  {isSending ? "Sending Message..." : "Send Message"}
                  {!isSending && <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>}
                </motion.button>

                <AnimatePresence>
                  {submitted && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="bg-green-500/10 border border-green-500/20 p-4 rounded-xl text-green-600 text-center text-sm font-bold"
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