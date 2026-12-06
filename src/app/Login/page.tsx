"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, type Variants } from "framer-motion";

// ANIMATION SETTINGS
const containerVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.97,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.7,
      ease: "easeOut",
      staggerChildren: 0.15,
    },
  },
};

const leftVariants: Variants = {
  hidden: {
    opacity: 0,
    x: -50,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

const rightVariants: Variants = {
  hidden: {
    opacity: 0,
    x: 50,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

const stagger: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <main className="min-h-screen bg-[#f5f8fa] flex items-center justify-center p-4 sm:p-8">
      {/* MAIN CONTAINER */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full max-w-6xl bg-white rounded-2xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2"
      >
        {/* LEFT SECTION */}
        <motion.div
          variants={leftVariants}
          className="relative bg-[#071c2c] text-white p-8 sm:p-12 flex flex-col justify-between min-h-75 md:min-h-162.5 overflow-hidden"
        >
          {/* BACKGROUND DECORATION */}
          <motion.div
            animate={{
              scale: [1, 1.15, 1],
              opacity: [0.15, 0.3, 0.15],
              x: [0, 15, 0],
              y: [0, 15, 0],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -right-24 -top-24 w-80 h-80 bg-[#00b8d4]/20 rounded-full blur-3xl"
          />

          {/* LOGO */}
          <motion.div variants={fadeUp} className="relative z-10">
            <h1 className="text-3xl font-extrabold tracking-tight">
              🚚 Carint<span className="text-[#00b8d4]">.</span>
            </h1>
          </motion.div>

          {/* CONTENT */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="relative z-10 my-12 md:my-0"
          >
            <motion.span
              variants={fadeUp}
              className="text-[#00b8d4] font-semibold text-sm tracking-widest uppercase inline-block"
            >
              Welcome to Carint
            </motion.span>

            <motion.h2
              variants={fadeUp}
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight mt-5"
            >
              Moving Your
              <span className="text-[#00b8d4]"> Business </span>
              Forward.
            </motion.h2>

            <motion.div
              initial={{ width: 0 }}
              animate={{ width: 80 }}
              transition={{
                duration: 0.8,
                delay: 0.6,
                ease: "easeOut",
              }}
              className="h-1 bg-[#00b8d4] mt-6 mb-6"
            />

            <motion.p
              variants={fadeUp}
              className="text-gray-300 leading-7 max-w-md"
            >
              Reliable transportation and logistics solutions. Sign in to access
              your account and manage your services.
            </motion.p>
          </motion.div>

          {/* BOTTOM */}
          <motion.div
            variants={fadeUp}
            className="relative z-10 border-t border-white/10 pt-6"
          >
            <p className="text-gray-400 text-sm">
              © 2026 Carint. All Rights Reserved.
            </p>
          </motion.div>
        </motion.div>

        {/* RIGHT SECTION */}
        <motion.div
          variants={rightVariants}
          className="flex items-center justify-center p-7 sm:p-12 lg:p-16"
        >
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="w-full max-w-md"
          >
            {/* HEADING */}
            <motion.div variants={fadeUp} className="mb-9">
              <span className="text-[#00b8d4] text-sm font-bold uppercase tracking-wider">
                Your Account
              </span>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#071c2c] mt-3">
                Welcome Back!
              </h2>

              <p className="text-gray-500 mt-3">
                Please enter your details to sign in.
              </p>
            </motion.div>

            {/* FORM */}
            <form className="space-y-6">
              {/* EMAIL */}
              <motion.div variants={fadeUp}>
                <label className="block text-sm font-semibold text-[#071c2c] mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  required
                  className="w-full px-4 py-3.5 border border-gray-200 rounded-lg outline-none text-gray-700 bg-gray-50 focus:bg-white focus:border-[#00b8d4] focus:ring-2 focus:ring-[#00b8d4]/20 transition duration-300"
                />
              </motion.div>

              {/* PASSWORD */}
              <motion.div variants={fadeUp}>
                <div className="flex justify-between mb-2">
                  <label className="text-sm font-semibold text-[#071c2c]">
                    Password
                  </label>

                  <a
                    href="/forgot-password"
                    className="text-sm font-medium text-[#00a9c5] hover:text-[#071c2c] transition"
                  >
                    Forgot Password?
                  </a>
                </div>

                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    required
                    className="w-full px-4 py-3.5 pr-20 border border-gray-200 rounded-lg outline-none text-gray-700 bg-gray-50 focus:bg-white focus:border-[#00b8d4] focus:ring-2 focus:ring-[#00b8d4]/20 transition duration-300"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-[#00a9c5] hover:text-[#071c2c] transition"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </motion.div>

              {/* REMEMBER */}
              <motion.div variants={fadeUp} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="remember"
                  className="w-4 h-4 accent-[#00b8d4] cursor-pointer"
                />

                <label
                  htmlFor="remember"
                  className="text-sm text-gray-600 cursor-pointer"
                >
                  Remember me
                </label>
              </motion.div>

              {/* SIGN IN BUTTON */}
              <motion.button
                variants={fadeUp}
                whileHover={{
                  scale: 1.02,
                  transition: { duration: 0.2 },
                }}
                whileTap={{
                  scale: 0.97,
                }}
                type="submit"
                className="w-full bg-[#00b8d4] hover:bg-[#071c2c] text-white font-bold py-4 rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-[#00b8d4]/20 active:scale-[0.98]"
              >
                Sign In →
              </motion.button>
            </form>

            {/* REGISTER */}
            <motion.div variants={fadeUp} className="mt-8 text-center">
              <p className="text-gray-500 text-sm">
                Do not have an account?
                <a
                  href="/register"
                  className="ml-1 font-bold text-[#00a9c5] hover:text-[#071c2c] transition"
                >
                  Create Account
                </a>
              </p>
            </motion.div>

            {/* BACK HOME */}
            <motion.div variants={fadeUp} className="mt-8 text-center">
              <Link
                href="/"
                className="text-sm font-semibold text-gray-400 hover:text-[#00b8d4] transition"
              >
                ← Back to Home
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </main>
  );
}
