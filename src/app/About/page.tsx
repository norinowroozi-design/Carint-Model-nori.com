"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import React from "react";

export default function About() {
  return (
    <div>
      <motion.div
        initial={{ x: -800, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        className=" grid mt-15 sm:mt-0 sm:flex sm:-space-x-120 gap-0 p-5 sm:p-25 justify-center items-center"
      >
        <div className="">
          <h1 className="font-black text-3xl sm:text-5xl">
            About <span className="text-[#08b8d7]">Us</span>
          </h1>
          <p className="mt-4 sm:pr-150">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiam
            repellendus architecto dolorem labore dolorum, fuga veritatis
            doloremque voluptate, nihil officiis, corporis explicabo commodi
            eius vitae. Sequi deserunt quaerat dolor quis?
          </p>
          <button className="h-12 mt-4 w-50 font-bold text-white bg-[#064a81] transition cursor-pointer hover:bg-[#394d64]">
            Read More
          </button>
        </div>
        <div className="">
          <Image
            className=" mt-10 sm:mt-0 sm:h-100 w-300"
            src={"/images/about-img.jpg"}
            alt="Picture"
            height={500}
            width={500}
          />
        </div>
      </motion.div>
    </div>
  );
}
