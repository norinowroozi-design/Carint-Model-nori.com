"use client"
import { motion } from 'framer-motion'
import Image from 'next/image'
import React from 'react'

export default function Services() {
  return (
    <div>
      {/* new main */}
      <div className=" p-5 sm:p-25">
        {/* title of main */}
        <motion.h1
          initial={{ x: -300, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="font-bold text-4xl"
        >
          Our <span className="text-[#08b8d7]">Services</span>
        </motion.h1>
        {/* para of main */}
        <motion.p
          initial={{ x: -300, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="mt-2"
        >
          There are many variations of passages of lorem inspum available, but
          the majority have suffered alterations.
        </motion.p>
      </div>
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        className=" grid mt-15 sm:mt-0 sm:flex gap-8 ml-5 sm:ml-25"
      >
        <div className="bg-gray-50 h-50 w-110 sm:w-160 flex p-5 sm:p-10 ">
          <div>
            <Image
              src={"/images/s1.png"}
              alt="Picture"
              height={150}
              width={150}
            />
          </div>
          <div className="ml-5">
            <h1 className="font-bold text-2xl">AIR TRANSPORT</h1>
            <p className="mt-2">
              fact that a reader will be distracted by the readable content of a
              page when looking at its layout. The point of using.
            </p>
            <h2 className="font-bold mt-3">Read More</h2>
          </div>
        </div>
        <div className="bg-gray-50 h-50 w-110 sm:w-160 flex p-5 sm:p-10 ">
          <div>
            <Image
              src={"/images/s2.png"}
              alt="Picture"
              height={150}
              width={150}
            />
          </div>
          <div className="ml-5">
            <h1 className="font-bold text-2xl">CARGO TRANSPORT</h1>
            <p className="mt-2">
              fact that a reader will be distracted by the readable content of a
              page when looking at its layout. The point of using.
            </p>
            <h2 className="font-bold mt-3">Read More</h2>
          </div>
        </div>
      </motion.div>
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        className=" grid sm:flex gap-8 ml-5 sm:ml-25 mt-10"
      >
        <div className="bg-gray-50 h-50 w-110 sm:w-160 flex p-5 sm:p-10 ">
          <div>
            <Image
              src={"/images/s3.png"}
              alt="Picture"
              height={150}
              width={150}
            />
          </div>
          <div className="ml-5">
            <h1 className="font-bold text-2xl">TRUCKS TRANSPORT</h1>
            <p className="mt-2">
              fact that a reader will be distracted by the readable content of a
              page when looking at its layout. The point of using.
            </p>
            <h2 className="font-bold mt-3">Read More</h2>
          </div>
        </div>
        <div className="bg-gray-50 h-50 w-110 sm:w-160 flex p-5 sm:p-10 ">
          <div>
            <Image
              src={"/images/s4.png"}
              alt="Picture"
              height={50}
              width={80}
            />
          </div>
          <div className="ml-5">
            <h1 className="font-bold text-2xl">TRAIN TRANSPORT</h1>
            <p className="mt-2">
              fact that a reader will be distracted by the readable content of a
              page when looking at its layout. The point of using.
            </p>
            <h2 className="font-bold mt-3">Read More</h2>
          </div>
        </div>
      </motion.div>
      <br />
      <br />
      <br />
      <br />
    </div>
  )
}
