
import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="h-screen flex flex-col justify-center items-center bg-gradient-to-r from-purple-500 to-blue-500 text-white relative">
      <motion.h1
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        className="text-5xl font-bold mb-4 text-center"
      >
        Welcome to Leo9 Studio
      </motion.h1>
      <motion.p
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.3 }}
        className="text-xl mb-8 text-center max-w-xl"
      >
        We craft high-quality digital experiences with stunning designs and animations.
      </motion.p>
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="bg-white text-purple-600 font-bold py-3 px-6 rounded-lg shadow-lg"
      >
        Get Started
      </motion.button>
    </section>
  );
};

export default Hero;
