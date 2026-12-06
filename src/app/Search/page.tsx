"use client";

import { useState } from "react";
import { motion, type Variants } from "framer-motion";

// SERVICES DATA
const services = [
  {
    title: "Road Transportation",
    category: "Transportation",
    location: "Herat, Afghanistan",
    description: "Reliable and efficient road transportation for your goods.",
    tag: "Popular",
  },
  {
    title: "Cargo Delivery",
    category: "Cargo",
    location: "Kabul, Afghanistan",
    description: "Professional cargo delivery with secure handling.",
    tag: "Featured",
  },
  {
    title: "Warehouse Storage",
    category: "Storage",
    location: "Herat, Afghanistan",
    description: "Safe and organized storage solutions for your business.",
    tag: "Available",
  },
  {
    title: "International Shipping",
    category: "Shipping",
    location: "Afghanistan",
    description: "Shipping solutions for international transportation.",
    tag: "Popular",
  },
];

// ANIMATION SETTINGS
const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 35,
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

const stagger: Variants = {
  hidden: {},

  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

export default function Search() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Services");
  const [location, setLocation] = useState("");

  // FILTER SERVICES
  const filteredServices = services.filter((service) => {
    const matchesSearch =
      service.title.toLowerCase().includes(search.toLowerCase()) ||
      service.description.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All Services" || service.category === category;

    const matchesLocation = service.location
      .toLowerCase()
      .includes(location.toLowerCase());

    return matchesSearch && matchesCategory && matchesLocation;
  });

  // RESET FILTERS
  const resetFilters = () => {
    setSearch("");
    setLocation("");
    setCategory("All Services");
  };

  return (
    <main className="min-h-screen bg-[#f5f8fa]">
      {/* HERO SECTION */}
      <section className="bg-[#071c2c] px-5 py-20 sm:py-24 relative overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
          className="absolute -top-32 -right-20 w-96 h-96 bg-[#00b8d4]/20 rounded-full blur-[100px]"
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="relative max-w-5xl mx-auto text-center"
        >
          <motion.span
            variants={fadeUp}
            className="text-[#00b8d4] font-bold tracking-[3px] text-sm uppercase inline-block"
          >
            Find What You Need
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="text-white text-3xl sm:text-5xl font-extrabold mt-5 leading-tight"
          >
            Search Our <span className="text-[#00b8d4]">Services</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="text-gray-300 mt-5 max-w-xl mx-auto leading-7"
          >
            Discover reliable transportation, cargo delivery, shipping and
            logistics solutions with Carint.
          </motion.p>

          {/* SEARCH BOX */}
          <motion.div
            variants={fadeUp}
            className="mt-12 bg-white p-3 sm:p-4 rounded-xl shadow-2xl flex flex-col md:flex-row gap-3"
          >
            <div className="flex-1 flex items-center px-3">
              <span className="text-[#00b8d4] text-xl mr-3">⌕</span>

              <input
                type="text"
                placeholder="What are you looking for?"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full py-3 outline-none text-gray-700 placeholder:text-gray-400 bg-transparent"
              />
            </div>

            <div className="flex-1 flex items-center px-3 border-t md:border-t-0 md:border-l border-gray-200">
              <span className="text-[#00b8d4] mr-3">⌖</span>

              <input
                type="text"
                placeholder="Enter location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full py-3 outline-none text-gray-700 placeholder:text-gray-400 bg-transparent"
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() =>
                document
                  .getElementById("results")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="bg-[#00b8d4] hover:bg-[#071c2c] text-white font-bold px-9 py-4 rounded-lg transition-all duration-300"
            >
              Search →
            </motion.button>
          </motion.div>

          <motion.p variants={fadeUp} className="text-gray-400 text-sm mt-5">
            Popular: Transportation, Cargo, Shipping, Storage
          </motion.p>
        </motion.div>
      </section>

      {/* MAIN CONTENT */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16" id="results">
        {/* SECTION HEADING */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 mb-10"
        >
          <div>
            <motion.span
              variants={fadeUp}
              className="text-[#00b8d4] text-sm font-bold uppercase tracking-widest inline-block"
            >
              Explore Carint
            </motion.span>

            <motion.h2
              variants={fadeUp}
              className="text-2xl sm:text-3xl font-extrabold text-[#071c2c] mt-2"
            >
              Discover Our Services
            </motion.h2>
          </div>

          <motion.p variants={fadeUp} className="text-gray-500 text-sm">
            {filteredServices.length} services found
          </motion.p>
        </motion.div>

        {/* FILTERS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 mb-10"
        >
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="bg-white border border-gray-200 text-gray-700 rounded-lg px-5 py-3 outline-none focus:border-[#00b8d4] transition"
          >
            <option>All Services</option>
            <option>Transportation</option>
            <option>Cargo</option>
            <option>Storage</option>
            <option>Shipping</option>
          </select>

          <button
            onClick={resetFilters}
            className="text-[#00a9c5] font-semibold hover:text-[#071c2c] transition text-left"
          >
            Clear Filters ✕
          </button>
        </motion.div>

        {/* RESULTS */}
        {filteredServices.length > 0 ? (
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7"
          >
            {filteredServices.map((service) => (
              <motion.div
                key={service.title}
                variants={fadeUp}
                whileHover={{
                  y: -10,
                  transition: { duration: 0.3 },
                }}
                className="group bg-white rounded-xl border border-gray-100 p-7 hover:shadow-xl hover:shadow-gray-200/70 transition-shadow duration-300"
              >
                <div className="flex items-center justify-between">
                  <motion.div
                    whileHover={{ rotate: 8, scale: 1.1 }}
                    className="w-14 h-14 rounded-lg bg-[#00b8d4]/10 flex items-center justify-center text-[#00a9c5] text-2xl"
                  >
                    {service.category === "Transportation"
                      ? "🚚"
                      : service.category === "Cargo"
                      ? "📦"
                      : service.category === "Storage"
                      ? "🏢"
                      : "🌍"}
                  </motion.div>

                  <span className="text-xs font-bold text-[#00a9c5] bg-[#00b8d4]/10 px-3 py-2 rounded-full">
                    {service.tag}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#071c2c] mt-6 group-hover:text-[#00a9c5] transition">
                  {service.title}
                </h3>

                <p className="text-gray-500 text-sm leading-6 mt-3">
                  {service.description}
                </p>

                <div className="border-t border-gray-100 mt-6 pt-5 flex items-center justify-between">
                  <span className="text-xs text-gray-400">
                    ⌖ {service.location}
                  </span>

                  <a
                    href="/services"
                    className="text-[#00a9c5] font-bold text-sm hover:text-[#071c2c] transition"
                  >
                    Explore →
                  </a>
                </div>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="empty"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-white rounded-xl p-12 text-center border border-gray-100"
          >
            <div className="text-5xl mb-5">🔎</div>

            <h3 className="text-xl font-bold text-[#071c2c]">
              No Services Found
            </h3>

            <p className="text-gray-500 mt-3">
              Try another keyword or change your filters.
            </p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={resetFilters}
              className="mt-6 bg-[#00b8d4] text-white px-7 py-3 rounded-lg font-semibold hover:bg-[#071c2c] transition"
            >
              Reset Search
            </motion.button>
          </motion.div>
        )}
      </section>

      {/* BOTTOM CTA */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
        className="bg-[#071c2c] px-5 py-16 text-center"
      >
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-white text-2xl sm:text-3xl font-extrabold"
        >
          Need Help Finding a Service?
        </motion.h2>

        <p className="text-gray-400 mt-4">
          Our team is ready to help you find the right solution.
        </p>

        <motion.a
          href="/contact"
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.96 }}
          className="inline-block mt-7 bg-[#00b8d4] hover:bg-white hover:text-[#071c2c] text-white px-9 py-4 rounded-lg font-bold transition-all duration-300"
        >
          Contact Us →
        </motion.a>
      </motion.section>
    </main>
  );
}
