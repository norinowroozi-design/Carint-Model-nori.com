"use client";

import { MapPin, Phone, Mail, ArrowRight } from "lucide-react";
import { motion, type Variants } from "framer-motion";

const links = ["Home", "About", "Services", "Contact Us"];

const columns: Variants = {
  hidden: {
    opacity: 0,
    y: 25,
  },

  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

export default function Footer() {
  return (
    <footer className="overflow-hidden mt-15 sm:mt-0 bg-[#062238] text-white">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-10">
        <motion.div
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.15 } },
          }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-16"
        >
          {/* ADDRESS */}
          <motion.div variants={columns}>
            <h2 className="mb-7 text-2xl font-semibold">Address</h2>

            <div className="space-y-5 text-gray-300">
              <a
                href="#"
                className="flex items-center gap-3 transition hover:text-cyan-400"
              >
                <MapPin size={19} />
                <span>Herat, Afghanistan</span>
              </a>

              <a
                href="tel:+01234567890"
                className="flex items-center gap-3 transition hover:text-cyan-400"
              >
                <Phone size={19} />
                <span>Call +93 779875409</span>
              </a>

              <a
                href="mailto:demo@gmail.com"
                className="flex items-center gap-3 transition hover:text-cyan-400"
              >
                <Mail size={20} />
                <span>norinowroozi@gmail.com</span>
              </a>
            </div>

            {/* Simple Contact Link */}
            <a
              href="mailto:demo@gmail.com"
              className="mt-7 inline-flex items-center gap-2 text-sm text-cyan-400 transition hover:gap-4"
            >
              Get in touch <ArrowRight size={16} />
            </a>
          </motion.div>

          {/* INFO */}
          <motion.div variants={columns}>
            <h2 className="mb-7 text-2xl font-semibold">Info</h2>

            <p className="max-w-xs leading-7 text-gray-300">
              We provide quality services with creativity and innovation. Our
              goal is to create meaningful experiences and bring your ideas to
              life.
            </p>
          </motion.div>

          {/* LINKS */}
          <motion.div variants={columns}>
            <h2 className="mb-7 text-2xl font-semibold">Links</h2>

            <ul className="space-y-5">
              {links.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="group relative inline-block text-gray-300 transition hover:text-cyan-400"
                  >
                    {link}

                    <span className="absolute -bottom-1 left-0 h-px w-0 bg-cyan-400 transition-all duration-300 group-hover:w-full" />
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* SUBSCRIBE */}
          <motion.div variants={columns}>
            <h2 className="mb-7 text-2xl font-semibold">Subscribe</h2>

            <form onSubmit={(e) => e.preventDefault()} className="space-y-5">
              <input
                type="email"
                required
                placeholder="Enter email"
                className="w-full border-b border-gray-400 bg-transparent px-1 py-3 text-white outline-none transition placeholder:text-gray-300 focus:border-cyan-400"
              />

              <motion.button
                type="submit"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="w-full bg-[#109DB0] py-3 cursor-pointer text-white transition hover:bg-cyan-600"
              >
                Subscribe
              </motion.button>
            </form>
          </motion.div>
        </motion.div>
      </div>

      {/* COPYRIGHT */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="bg-white px-5 py-8 text-center"
      >
        <p className="text-sm text-[#263746] sm:text-base">
          © 2026 All Rights Reserved By{" "}
          <span className="font-semibold text-[#062238]">NorAqa Nowroozi</span>
        </p>
      </motion.div>
    </footer>
  );
}
