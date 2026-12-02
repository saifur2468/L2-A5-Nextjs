'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  FaSearch,
  FaBuilding,
  FaCompass,
  FaHandshake,
  FaArrowRight,
} from 'react-icons/fa';

const SPACE_CATEGORIES = ['Family', 'Bachelor', 'Office', 'Sublet'] as const;
type SpaceCategory = (typeof SPACE_CATEGORIES)[number];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' as const },
  },
};

export default function OurServicesSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<SpaceCategory>('Family');

  return (
    <section
      id="our-services"
      aria-labelledby="our-services-heading"
      className="bg-white dark:bg-slate-950 text-black dark:text-slate-100 py-20 sm:py-24 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10"
        >
          <div>
            <h2
              id="our-services-heading"
              className="text-3xl sm:text-4xl font-extrabold tracking-tight text-black dark:text-white"
            >
              Our <span className="text-blue-700 dark:text-blue-400">Services</span>
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-700 dark:text-slate-300">
              Find, list, request homes, or earn - all in one place.
            </p>
          </div>

          <p className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400">
            <span className="text-blue-700 dark:text-blue-400 font-semibold">
              4 core services
            </span>{' '}
            &middot; Instant concierge &amp; owner tools
          </p>
        </motion.div>

        {/* Asymmetric 12-Column Bento Container */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          variants={fadeUp}
          className="grid grid-cols-1 lg:grid-cols-12 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm"
        >
          {/* 01. Search Property (7 cols on lg) */}
          <div className="group lg:col-span-7 p-6 sm:p-8 lg:p-10 border-b lg:border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-blue-50/40 dark:hover:bg-slate-800/60 transition-colors duration-300 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 text-xs font-semibold">
                  <span className="text-blue-700 dark:text-blue-400 font-bold">
                    01
                  </span>
                  <span className="text-slate-400">&middot;</span>
                  <span className="text-slate-600 dark:text-slate-400">
                    Renters &amp; Teams
                  </span>
                </div>
                <span className="flex h-8 w-8 items-center justify-center rounded-xl text-blue-700 dark:text-blue-400 group-hover:scale-110 group-hover:bg-blue-100/70 dark:group-hover:bg-blue-950/70 transition-all duration-300">
                  <FaSearch className="w-3.5 h-3.5" />
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-black dark:text-white group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors duration-200">
                Search Property
              </h3>
              <p className="mt-2.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed max-w-xl">
                Find family, bachelor, office, or sublet spaces by area tailored
                to your budget.
              </p>

              {/* Interactive Space Category Pills */}
              <div
                role="group"
                aria-label="Property space category"
                className="mt-5 flex flex-wrap items-center gap-2"
              >
                {SPACE_CATEGORIES.map((category) => {
                  const isActive = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-all duration-200 ${
                        isActive
                          ? 'bg-blue-700 dark:bg-blue-600 text-white border-blue-700 dark:border-blue-600 shadow-xs'
                          : 'bg-white dark:bg-slate-950 text-black dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-blue-600 dark:hover:border-blue-400 hover:text-blue-700 dark:hover:text-blue-400'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                Selected:{' '}
                <strong className="font-semibold text-black dark:text-white">
                  {selectedCategory} spaces
                </strong>
              </span>

              <Link
                href={`/properties?category=${selectedCategory.toLowerCase()}`}
                className="group/btn inline-flex items-center gap-2 rounded-xl bg-black dark:bg-blue-600 hover:bg-blue-700 dark:hover:bg-blue-500 text-white px-5 py-2.5 text-xs font-bold transition-all duration-200 shadow-xs"
              >
                <span>Search Spaces</span>
                <FaArrowRight className="w-3 h-3 transition-transform duration-200 group-hover/btn:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* 02. Post Your Property (5 cols on lg) */}
          <div className="group lg:col-span-5 p-6 sm:p-8 lg:p-10 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-blue-50/40 dark:hover:bg-slate-800/60 transition-colors duration-300 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 text-xs font-semibold">
                  <span className="text-blue-700 dark:text-blue-400 font-bold">
                    02
                  </span>
                  <span className="text-slate-400">&middot;</span>
                  <span className="text-slate-600 dark:text-slate-400">
                    Property Owners
                  </span>
                </div>
                <span className="flex h-8 w-8 items-center justify-center rounded-xl text-blue-700 dark:text-blue-400 group-hover:scale-110 group-hover:bg-blue-100/70 dark:group-hover:bg-blue-950/70 transition-all duration-300">
                  <FaBuilding className="w-3.5 h-3.5" />
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-black dark:text-white group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors duration-200">
                Post Your Property
              </h3>
              <p className="mt-2.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                Publish your first listing completely free and connect with
                thousands of verified tenants.
              </p>
            </div>

            <div className="mt-8 pt-5 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                First listing free &middot; Verified tenant reach
              </span>

              <Link
                href="/properties"
                className="group/btn inline-flex items-center gap-2 rounded-xl bg-black dark:bg-blue-600 hover:bg-blue-700 dark:hover:bg-blue-500 text-white px-5 py-2.5 text-xs font-bold transition-all duration-200 shadow-xs"
              >
                <span>List Property Free</span>
                <FaArrowRight className="w-3 h-3 transition-transform duration-200 group-hover/btn:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* 03. Order Home (5 cols on lg) */}
          <div className="group lg:col-span-5 p-6 sm:p-8 lg:p-10 border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-blue-50/40 dark:hover:bg-slate-800/60 transition-colors duration-300 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 text-xs font-semibold">
                  <span className="text-blue-700 dark:text-blue-400 font-bold">
                    03
                  </span>
                  <span className="text-slate-400">&middot;</span>
                  <span className="text-slate-600 dark:text-slate-400">
                    Concierge Sourcing
                  </span>
                </div>
                <span className="flex h-8 w-8 items-center justify-center rounded-xl text-blue-700 dark:text-blue-400 group-hover:scale-110 group-hover:bg-blue-100/70 dark:group-hover:bg-blue-950/70 transition-all duration-300">
                  <FaCompass className="w-3.5 h-3.5" />
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-black dark:text-white group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors duration-200">
                Order Home
              </h3>
              <p className="mt-2.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                Looking for a specific rental? Tell us your requirements and let
                our experts find it for you.
              </p>
            </div>

            <div className="mt-8 pt-5 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                Dedicated expert property matching
              </span>

              <Link
                href="/properties"
                className="group/btn inline-flex items-center gap-2 rounded-xl bg-black dark:bg-blue-600 hover:bg-blue-700 dark:hover:bg-blue-500 text-white px-5 py-2.5 text-xs font-bold transition-all duration-200 shadow-xs"
              >
                <span>Request Custom Match</span>
                <FaArrowRight className="w-3 h-3 transition-transform duration-200 group-hover/btn:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* 04. Earn with Us (7 cols on lg) */}
          <div className="group lg:col-span-7 p-6 sm:p-8 lg:p-10 bg-white dark:bg-slate-900 hover:bg-blue-50/40 dark:hover:bg-slate-800/60 transition-colors duration-300 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 text-xs font-semibold">
                  <span className="text-blue-700 dark:text-blue-400 font-bold">
                    04
                  </span>
                  <span className="text-slate-400">&middot;</span>
                  <span className="text-slate-600 dark:text-slate-400">
                    Agents &amp; Referrers
                  </span>
                </div>
                <span className="flex h-8 w-8 items-center justify-center rounded-xl text-blue-700 dark:text-blue-400 group-hover:scale-110 group-hover:bg-blue-100/70 dark:group-hover:bg-blue-950/70 transition-all duration-300">
                  <FaHandshake className="w-4 h-4" />
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-black dark:text-white group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors duration-200">
                Earn with Us
              </h3>
              <p className="mt-2.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed max-w-xl">
                Join our agent &amp; referral network to generate extra income
                by listing or sharing properties.
              </p>
            </div>

            <div className="mt-8 pt-5 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                Commission on verified listings &amp; referrals
              </span>

              <Link
                href="/properties"
                className="group/btn inline-flex items-center gap-2 rounded-xl bg-black dark:bg-blue-600 hover:bg-blue-700 dark:hover:bg-blue-500 text-white px-5 py-2.5 text-xs font-bold transition-all duration-200 shadow-xs"
              >
                <span>Join Partner Network</span>
                <FaArrowRight className="w-3 h-3 transition-transform duration-200 group-hover/btn:translate-x-1" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}