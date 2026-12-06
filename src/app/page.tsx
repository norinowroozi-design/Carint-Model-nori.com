"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import React from "react";

export default function Home() {
  return (
    <div>
      {/* Main page start here */}
      <motion.section
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        className="relative min-h-120 md:min-h-162.5 flex items-center bg-cover bg-center"
        style={{ backgroundImage: "url('/images/slider-bg.jpg')" }}
      >
        {/* Dark page */}
        <div className="absolute inset-0 bg-linear-to-r from-[#152536] via-[#061522]/90 to-transparent"></div>

        {/* titel of main */}
        <div className="relative z-10 sm:ml-10 max-w-7xl mx-auto w-full px-6 md:px-12">
          <motion.div
            initial={{ x: -400, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1 }}
            className="max-w-xl"
          >
            <h1 className="text-4xl text-white md:text-5xl font-extrabold leading-tight">
              WE PROVIDE BEST
              <br />
              <span className="text-[#00BFE0]">TRANSPORT</span> SERVICE
            </h1>

            <div className="w-30 h-1 bg-[#00BFE0] my-5"></div>

            <p className="text-gray-200 leading-relaxed text-sm md:text-base">
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Eum
              magnam, voluptates distinctio, officia architecto tenetur debitis
              hic aspernatur libero commodi atque fugit adipisci.
            </p>
            {/* button of main */}
            <button className="mt-7 bg-[#00BFE0] hover:bg-[#009bb8] text-white font-semibold px-6 py-4 rounded-lg transition duration-300 hover:-translate-y-1">
              Get A Quote →
            </button>
          </motion.div>

          {/* Dots of main */}
          <div className="flex justify-center gap-3 mt-16">
            <span className="w-3 h-3 rounded-full bg-white"></span>
            <span className="w-3 h-3 rounded-full bg-[#00BFE0]"></span>
            <span className="w-3 h-3 rounded-full bg-white"></span>
          </div>
        </div>
      </motion.section>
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
      <div>
        <motion.section
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="relative min-h-100 mt-20 sm:mt-0 sm:min-h-120 md:min-h-100 flex items-center bg-cover bg-center"
          style={{ backgroundImage: "url('/images/track-bg.jpg')" }}
        >
          {/* Dark page */}
          <div className="absolute inset-0 bg-linear-to-r from-[#152536] via-[#061522]/90 to-transparent"></div>

          {/* titel of main */}
          <div className="relative z-10 sm:ml-10 max-w-7xl mx-auto w-full px-6 md:px-12">
            <motion.div
              initial={{ x: -400, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 1 }}
              className="max-w-xl"
            >
              <h1 className="text-4xl text-white sm:text-4xl font-extrabold">
                Track Your
                <span className="text-[#00BFE0]"> Shipment</span>
              </h1>

              <div className="w-30 h-1 bg-[#00BFE0] my-5"></div>

              <p className="text-gray-200 leading-relaxed text-sm md:text-base">
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Eum
                magnam, voluptates distinctio, officia architecto tenetur
                debitis hic aspernatur libero commodi atque fugit adipisci.
              </p>
              {/* button of main */}
              <input
                className="mt-7 bg-white text-gray-500 font-semibold w-70 sm:w-100 pl-2 rounded-b-sm py-5"
                type="text"
                placeholder="Enter your tracking Number"
              />
              <button className="mt-7 ml-0.5 cursor-pointer bg-[#00BFE0] hover:bg-[#009bb8] text-white font-semibold px-6 py-5 rounded-sm transition duration-300 hover:-translate-y-1">
                TRACK →
              </button>
            </motion.div>
          </div>
        </motion.section>
      </div>
      {/* Clients */}
      <motion.div
        initial={{ x: -300, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <h1 className="font-bold text-3xl sm:text-4xl p-5 sm:p-25">
          What Says Our <span className="text-[#00BFE0]">Client</span>
        </h1>
      </motion.div>
      <motion.div
        initial={{ x: 700, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        className=" grid sm:flex gap-5 p-5 sm:pl-25"
      >
        <div className="">
          <div className="h-50 w-100 p-5 border-2 border-gray-300">
            <p>
              Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quas
              officia voluptatibus dolorum fuga tempore exercitationem nisi non
              perspiciatis, eum, asperiores et dignissimos quo minima deleniti
              neque ab cum laudantium? Qui!
            </p>
          </div>
          <div className="flex mt-8">
            <div className="">
              <Image
                src={"/images/Client-1.png"}
                alt="Client"
                height={80}
                width={80}
              />
            </div>
            <div className="ml-2 mt-3">
              <h1>
                NorAqa <br /> Nowroozi
              </h1>
            </div>
          </div>
        </div>
        <div className="">
          <div className="h-50 w-100 p-5 border-2 border-gray-300">
            <p>
              Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quas
              officia voluptatibus dolorum fuga tempore exercitationem nisi non
              perspiciatis, eum, asperiores et dignissimos quo minima deleniti
              neque ab cum laudantium? Qui!
            </p>
          </div>
          <div className="flex mt-8">
            <div className="">
              <Image
                src={"/images/Client-2.png"}
                alt="Client"
                height={80}
                width={80}
              />
            </div>
            <div className="ml-2 mt-3">
              <h1>
                Ali <br /> Hamta
              </h1>
            </div>
          </div>
        </div>
      </motion.div>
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
  );
}
