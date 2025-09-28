


import React from "react";
import { motion } from "framer-motion";
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaArrowRight } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="relative bg-gradient-to-br from-[#102A43] via-[#1D4D67] to-[#457B9D] text-white pt-20 pb-12 overflow-hidden">
      {/* Background Animated Floating Elements */}
      <motion.div
        animate={{ x: [-20, 20, -20], y: [10, -10, 10] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-10 left-10 w-16 h-16 bg-yellow-400 opacity-30 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ x: [30, -30, 30], y: [-20, 20, -20] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 right-10 w-24 h-24 bg-orange-400 opacity-30 rounded-full blur-2xl"
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
        
        {/* Company Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center md:items-start"
        >
          <h2 className="text-3xl font-extrabold text-yellow-400">Spand Rehab</h2>
          <p className="mt-3 text-sm opacity-90 text-center md:text-left">
            Your trusted physiotherapy partner for home & online consultations.
          </p>
        </motion.div>

        {/* Quick Links */} 
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="flex flex-col items-center"
        >
          <h3 className="text-xl font-semibold text-yellow-400">Quick Links</h3>
          <ul className="mt-3 space-y-3">
            {["Home", "Services", "Book Online", "About Us", "Contact"].map((link, index) => (
              <motion.li
                key={index}
                whileHover={{ scale: 1.1, x: 5 }}
                className="text-white hover:text-yellow-400 transition-all cursor-pointer"
              >
                {link}
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Contact Details */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="flex flex-col items-center"
        >
          <h3 className="text-xl font-semibold text-yellow-400">Contact Us</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-center space-x-2">
              <FaPhoneAlt className="text-yellow-400" /> <span>+91 98765 43210</span>
            </li>
            <li className="flex items-center space-x-2">
              <FaEnvelope className="text-yellow-400" /> <span>support@physiocare.com</span>
            </li>
            <li className="flex items-center space-x-2">
              <FaMapMarkerAlt className="text-yellow-400" /> <span>Indore, Madhya Pradesh</span>
            </li>
          </ul>
        </motion.div>

        {/* Call-to-Action (Book Appointment) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="flex flex-col items-center md:items-end"
        >
          <h3 className="text-xl font-semibold text-yellow-400">Need an Appointment?</h3>
          <p className="text-sm opacity-80 mt-2 text-center md:text-right">
            Book your physiotherapy session now and start your recovery journey.
          </p>
          <motion.a
            whileHover={{ scale: 1.1 }}
            href="#"
            className="mt-4 bg-yellow-400 text-gray-900 px-6 py-3 rounded-lg font-semibold hover:bg-yellow-500 transition flex items-center space-x-2"
          >
            <span>Book Now</span> <FaArrowRight />
          </motion.a>
        </motion.div>
      </div>

      {/* Social Media Links */}
      <div className="flex justify-center space-x-6 mt-8">
        {[FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn].map((Icon, index) => (
          <motion.a
            key={index}
            whileHover={{ scale: 1.2, rotate: 10, boxShadow: "0px 0px 10px rgba(255, 206, 86, 0.6)" }}
            href="#"
            className="p-3 bg-white text-[#457B9D] rounded-full shadow-md hover:bg-yellow-400 hover:text-white transition-colors"
          >
            <Icon size={18} />
          </motion.a>
        ))}
      </div>

      {/* Bottom Line */}
      <div className="mt-12 border-t border-white opacity-40 pt-4 text-center text-sm">
        © {new Date().getFullYear()} PhysioCare. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;