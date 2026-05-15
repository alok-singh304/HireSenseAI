import React from 'react';
import { motion } from 'framer-motion';

const Home = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <motion.h1 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-5xl font-bold text-primary mb-4"
      >
        Welcome to HireSense AI
      </motion.h1>
      <p className="text-xl text-gray-600 dark:text-gray-400">
        Smart Interview & Resume Evaluation Platform
      </p>
    </div>
  );
};

export default Home;
