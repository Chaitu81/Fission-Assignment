
import React from 'react';
import { motion } from 'framer-motion';

const services = [
  { title: 'Design', description: 'Beautiful UI/UX design solutions.' },
  { title: 'Development', description: 'High-quality frontend & backend development.' },
  { title: 'Marketing', description: 'Digital marketing solutions.' },
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto text-center mb-12">
        <h2 className="text-4xl font-bold">Our Services</h2>
        <p className="mt-4 text-gray-600">We offer a wide range of services to make your project shine.</p>
      </div>
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8 px-4">
        {services.map((service, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            className="bg-white p-8 rounded-xl shadow-lg text-center"
          >
            <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
            <p className="text-gray-600">{service.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Services;
