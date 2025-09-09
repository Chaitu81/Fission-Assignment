
import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed w-full bg-white shadow z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
        <div className="text-2xl font-bold">Leo9</div>
        <div className="hidden md:flex space-x-6">
          <a href="#" className="hover:text-blue-600 transition">Home</a>
          <a href="#services" className="hover:text-blue-600 transition">Services</a>
          <a href="#portfolio" className="hover:text-blue-600 transition">Portfolio</a>
        </div>
        <div className="md:hidden" onClick={() => setOpen(!open)}>
          <div className="space-y-1">
            <span className="block w-6 h-0.5 bg-black"></span>
            <span className="block w-6 h-0.5 bg-black"></span>
            <span className="block w-6 h-0.5 bg-black"></span>
          </div>
        </div>
      </div>
      {open && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          className="md:hidden bg-white shadow"
        >
          <a href="#" className="block p-4 hover:bg-gray-100">Home</a>
          <a href="#services" className="block p-4 hover:bg-gray-100">Services</a>
          <a href="#portfolio" className="block p-4 hover:bg-gray-100">Portfolio</a>
        </motion.div>
      )}
    </nav>
  );
};

export default Navbar;
