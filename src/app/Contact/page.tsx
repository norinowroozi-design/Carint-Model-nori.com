"use client"
import { motion } from 'framer-motion'
import React from 'react'

export default function Contact() {
  return (
    <div>
      {/* contact us */}
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        className=" mt-20 sm:mt-0 p-5 sm:p-25"
      >
        <h1 className="font-black text-5xl">Contact Us</h1>
        <input
          className="mt-10 shadow-2xl h-13 p-2 w-110"
          type="text"
          placeholder="Your Name"
        />{" "}
        <br />
        <input
          className="mt-4 shadow-2xl h-13 p-2 w-110"
          type="text"
          placeholder="Phone Number"
        />{" "}
        <br />
        <input
          className="mt-4 shadow-2xl h-13 p-2 w-110"
          type="text"
          placeholder="Email"
        />{" "}
        <br />
        <input
          className="mt-4 shadow-2xl h-35 p-2 w-110"
          type="text"
          placeholder="Message"
        />{" "}
        <br />
        <button className="mt-7 ml-0.5 bg-[#00BFE0] hover:bg-[#009bb8] text-white font-semibold cursor-pointer px-8  py-4 rounded-sm transition duration-300 hover:-translate-y-1">
          SEND
        </button>
      </motion.div>
    </div>
  )
}
