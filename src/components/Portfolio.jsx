
import React from 'react';
import { motion } from 'framer-motion';

const projects = [
  { title: 'Project 1', image: 'https://via.placeholder.com/400x300' },
  { title: 'Project 2', image: 'https://via.placeholder.com/400x300' },
  { title: 'Project 3', image: 'https://via.placeholder.com/400x300' },
];

const Portfolio = () => {
  return (
    <section id="portfolio" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto text-center mb-12">
        <h2 className="text-4xl font-bold">Portfolio</h2>
        <p className="mt-4 text-gray-600">Some of our recent works with amazing animations.</p>
      </div>
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8 px-4">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            className="rounded-xl overflow-hidden shadow-lg"
          >
            <img src={project.image} alt={project.title} className="w-full h-64 object-cover" />
            <div className="p-4 text-center font-bold">{project.title}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Portfolio;
