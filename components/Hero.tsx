import React from "react";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 px-6">
      <div className="absolute top-0 left-0 w-full h-full -z-10 pointer-events-none opacity-30 dark:opacity-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="text-center lg:text-left z-10 order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 text-sm font-semibold mb-6">
              Available for new projects
            </span>
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-zinc-900 dark:text-white mb-6 leading-[0.9]">
              Hi, I’m <span className="text-indigo-600">Blaise</span> Pascal
              Mercado
            </h1>
            <p className="text-xl md:text-2xl text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto lg:mx-0 font-light leading-relaxed mb-10">
              A{" "}
              <span className="text-zinc-900 dark:text-white font-medium">
                Full-Stack Web Developer
              </span>{" "}
              crafting digital excellence through modern technologies and
              creative design.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href="#projects"
                className="group relative px-8 py-4 bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 rounded-full font-bold transition-all hover:scale-105 active:scale-95"
              >
                View My Work
              </a>
              <a
                href="#contact"
className="group relative px-8 py-4 bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 rounded-full font-bold transition-all hover:scale-105 active:scale-95"
              >
                Let's Talk
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="relative order-1 lg:order-2 flex justify-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="relative w-64 h-64 md:w-96 md:h-96">
            <div className="absolute inset-0 bg-indigo-600 rounded-3xl rotate-6 -z-10 blur-xl opacity-20 animate-pulse" />
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500 to-purple-600 rounded-full scale-110 -z-10 opacity-10 animate-spin-slow" />
            <img
              src="https://i.imgur.com/mCXs6OM.jpeg"
              alt="Blaise Pascal Mercado"
              className="w-full h-full object-cover rounded-3xl shadow-2xl"
            />
          </div>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <ArrowDown className="text-zinc-400" />
      </motion.div>
    </section>
  );
};

export default Hero;
