'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaWifi,
  FaWineGlassAlt,
  FaHotTub,
  FaCoffee,
  FaTv,
  FaWind,
  FaSun,
  FaCar,
  FaUtensils,
  FaTshirt,
  FaShieldAlt,
  FaKey,
  FaLinkedinIn,
  FaEnvelope,
  FaGlobe,
  FaCheckCircle,
  FaHome,
  FaPlay,
  FaArrowRight,
  FaStar,
  FaTimes,
} from 'react-icons/fa';

type TeamMember = {
  name: string;
  role: string;
  experience: string;
  bio: string;
  image: string;
  socials: {
    linkedin: string;
    email: string;
  };
  specialty: string;
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: 'easeOut' as const },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.07,
    },
  },
};

const scrollViewConfig = { once: true, amount: 0.12 } as const;

const ROOM_SERVICES = [
  {
    id: 'wifi',
    icon: FaWifi,
    title: 'High-Speed WiFi',
    desc: 'Complimentary fiber internet available in all rooms and common areas.',
  },
  {
    id: 'minibar',
    icon: FaWineGlassAlt,
    title: 'Mini Bar',
    desc: 'Stocked with refreshing beverages, snacks, and treats upon arrival.',
  },
  {
    id: 'jacuzzi',
    icon: FaHotTub,
    title: 'Luxury Jacuzzi',
    desc: 'Relax and unwind in a private heated jacuzzi after a long day.',
  },
  {
    id: 'coffee',
    icon: FaCoffee,
    title: 'Coffee Maker',
    desc: 'Premium espresso machine and tea assortment ready for your mornings.',
  },
  {
    id: 'tv',
    icon: FaTv,
    title: 'Widescreen Smart TV',
    desc: 'Equipped with Netflix, YouTube, and international satellite channels.',
  },
  {
    id: 'ac',
    icon: FaWind,
    title: 'Climate Air Conditioner',
    desc: 'Individually controlled climate settings for optimal room temperature.',
  },
  {
    id: 'balcony',
    icon: FaSun,
    title: 'Private Balcony',
    desc: 'Scenic city or garden views with comfortable outdoor seating.',
  },
  {
    id: 'parking',
    icon: FaCar,
    title: 'Secure Parking',
    desc: '24/7 monitored underground parking space reserved for residents.',
  },
  {
    id: 'kitchenette',
    icon: FaUtensils,
    title: 'Modern Kitchenette',
    desc: 'Includes microwave, refrigerator, and essential kitchen utilities.',
  },
  {
    id: 'laundry',
    icon: FaTshirt,
    title: 'Laundry & Towels',
    desc: 'Fresh premium bath towels, linens, and in-building washing facilities.',
  },
  {
    id: 'security',
    icon: FaShieldAlt,
    title: '24/7 Security',
    desc: 'CCTV surveillance and biometric access control for complete peace of mind.',
  },
  {
    id: 'keyless',
    icon: FaKey,
    title: 'Smart Keyless Entry',
    desc: 'Secure digital passcode lock system for seamless and safe check-in.',
  },
];

const HIGHLIGHTS = [
  'Easy and secure online booking',
  '24/7 customer & concierge support',
  'Exclusive discounts and offers',
  'Flexible cancellation policies',
];

const SOCIAL_LINKS = [
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com',
    icon: FaLinkedinIn,
  },
  {
    name: 'Website',
    href: 'https://rentnest.com',
    icon: FaGlobe,
  },
  {
    name: 'Email',
    href: 'mailto:contact@rentnest.com',
    icon: FaEnvelope,
  },
];

const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Eleanor Vance',
    role: 'General & Property Director',
    experience: '12+ Yrs Experience',
    bio: 'Oversees luxury residential operations, ensuring maximum property value and elite hospitality standards across all portfolio locations.',
    image:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
    socials: {
      linkedin: '#',
      email: 'eleanor@rentnest.com',
    },
    specialty: 'Asset Management & Guest Relations',
  },
  {
    name: 'Marcus Sterling',
    role: 'Head of Leasing & Portfolio',
    experience: '9+ Yrs Experience',
    bio: 'Specializes in high-end long-term stays, corporate relocations, and personalized client onboarding experiences.',
    image:
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80',
    socials: {
      linkedin: '#',
      email: 'marcus@rentnest.com',
    },
    specialty: 'Client Acquisition & VIP Relations',
  },
  {
    name: 'Sophia Chen',
    role: 'Chief Hospitality & Concierge',
    experience: '8+ Yrs Experience',
    bio: 'Dedicated to curating bespoke 5-star living experiences, private dining requests, and around-the-clock resident assistance.',
    image:
      'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80',
    socials: {
      linkedin: '#',
      email: 'sophia@rentnest.com',
    },
    specialty: 'Concierge & Lifestyle Services',
  },
  {
    name: 'David Ross',
    role: 'Operations & Facilities Lead',
    experience: '10+ Yrs Experience',
    bio: 'Ensures all properties meet strict structural, environmental, and automated smart-building safety protocols.',
    image:
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80',
    socials: {
      linkedin: '#',
      email: 'david@rentnest.com',
    },
    specialty: 'Facility Tech & Maintenance',
  },
];

const FALLBACK_IMAGE =
  'https://placehold.co/800x600/0f172a/ffffff?text=RentNest';

const FALLBACK_TEAM_IMAGE =
  'https://placehold.co/400x500/eff6ff/1d4ed8?text=Team+Member';

export default function AboutSection() {
  const [isPlayingReel, setIsPlayingReel] = useState(false);
  const [selectedMember, setSelectedMember] =
    useState<TeamMember | null>(null);

  const handleImageError = (
    e: React.SyntheticEvent<HTMLImageElement>,
  ) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = FALLBACK_IMAGE;
  };

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-white dark:bg-slate-950 text-black dark:text-slate-100 py-20 sm:py-24 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 1. ABOUT RENTNEST (MATCHED TO SCREENSHOT LAYOUT) */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={scrollViewConfig}
          variants={staggerContainer}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center pb-20 border-b border-slate-200 dark:border-slate-800"
        >
          {/* Left Featured Building Card */}
          <motion.div variants={fadeUp} className="relative lg:col-span-5">
            <div className="group relative overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80"
                alt="RentNest Apartment Building"
                className="h-[460px] sm:h-[520px] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                onError={handleImageError}
              />

              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/85 via-black/30 to-transparent p-6 sm:p-8 text-center text-white">
                <div className="rounded-xl border border-white/20 bg-slate-950/65 p-6 backdrop-blur-md">
                  <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600/20 text-blue-400">
                    <FaHome className="h-5 w-5" />
                  </div>

                  <h3 className="text-2xl font-extrabold tracking-[0.2em] text-white">
                    RENTNEST
                  </h3>

                  <div className="mx-auto my-3 h-px w-16 bg-blue-400" />

                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-blue-300">
                    ESTABLISHED • 2026
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Welcome & About Content */}
          <motion.div variants={fadeUp} className="space-y-7 lg:col-span-7">
            <div className="space-y-3">
              <span className="block text-xs font-bold uppercase tracking-[0.22em] text-blue-700 dark:text-blue-400">
                THE HEART OF HOSPITALITY • ABOUT RENTNEST
              </span>

              <h2
                id="about-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-black dark:text-white"
              >
                Welcome To a World of Warmth &amp; Elegance Apartments
              </h2>

              <p className="text-sm sm:text-base text-slate-800 dark:text-slate-300 leading-relaxed">
                Welcome to RentNest, your trusted platform for discovering
                and booking the finest apartments. Backed by{' '}
                <span className="font-semibold text-blue-700 dark:text-blue-400">
                  RentNest Industries Ltd.
                </span>{' '}
                — providing reliable tech since 1992 — we make long-term and
                boutique rental living seamless, comfortable, and dependable.
              </p>
            </div>

            {/* 2x2 Feature Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-200 dark:border-slate-800">
              {HIGHLIGHTS.map((feature) => (
                <div
                  key={feature}
                  className="flex items-center gap-3 text-black dark:text-slate-200"
                >
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-blue-50 dark:bg-blue-950/70 text-blue-700 dark:text-blue-400">
                    <FaCheckCircle className="h-4 w-4" />
                  </div>
                  <span className="text-sm font-medium">{feature}</span>
                </div>
              ))}
            </div>

            {/* Action & Reels Banner + Social Links */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-950 p-5 text-white shadow-sm">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    document
                      .getElementById('meet-our-team')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="rounded-xl bg-blue-600 hover:bg-blue-700 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors"
                >
                  KNOW MORE ABOUT US
                </button>

                <div className="flex items-center gap-2">
                  {/* {SOCIAL_LINKS.map((social) => {
                    const SocialIcon = social.icon;
                    return (
                      <a
                        key={social.name}
                        href={social.href}
                        target={
                          social.href.startsWith('http')
                            ? '_blank'
                            : undefined
                        }
                        rel={
                          social.href.startsWith('http')
                            ? 'noopener noreferrer'
                            : undefined
                        }
                        aria-label={social.name}
                        className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-700 bg-slate-900 text-blue-400 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-colors"
                      >
                        <SocialIcon className="h-3.5 w-3.5" />
                      </a>
                    );
                  })} */}
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-3">
                <span className="text-xs font-semibold uppercase tracking-widest text-slate-300">
                  VIEW REELS
                </span>
                <button
                  type="button"
                  onClick={() => setIsPlayingReel(true)}
                  aria-label="View property tour reels"
                  className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 hover:bg-blue-500 text-white transition-transform duration-200 hover:scale-105"
                >
                  <FaPlay className="ml-0.5 h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* 2. ROOM SERVICES & AMENITIES */}
        <div className="py-20 border-b border-slate-200 dark:border-slate-800">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={scrollViewConfig}
            variants={fadeUp}
            className="text-center max-w-2xl mx-auto mb-14"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-blue-700 dark:text-blue-400">
              WORLD-CLASS AMENITIES
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-black dark:text-white mt-2">
              Everything You Need For Comfortable Living
            </h3>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 mt-3 leading-relaxed">
              Explore the premium services and in-room facilities included with
              your apartment booking.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={scrollViewConfig}
            variants={staggerContainer}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {ROOM_SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.id}
                  variants={fadeUp}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-600 dark:hover:border-blue-400 rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-200 flex items-start gap-4"
                >
                  <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400 group-hover:bg-blue-600 group-hover:text-white flex items-center justify-center shrink-0 transition-colors duration-200">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-black dark:text-white group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">
                      {service.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 mt-1 leading-relaxed">
                      {service.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* 3. MEET OUR TEAM */}
        <div id="meet-our-team" className="pt-20">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={scrollViewConfig}
            variants={fadeUp}
            className="text-center max-w-2xl mx-auto mb-14"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-blue-700 dark:text-blue-400">
              EXCELLENCE IN SERVICE
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-black dark:text-white mt-2">
              Meet Our Team
            </h3>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 mt-3 leading-relaxed">
              Our dedicated team of property managers and resident support
              specialists committed to delivering comfortable living and
              dependable service.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={scrollViewConfig}
            variants={staggerContainer}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {TEAM_MEMBERS.map((member) => (
              <motion.div
                key={member.name}
                variants={fadeUp}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="group relative flex flex-col overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 hover:border-blue-600 dark:hover:border-blue-400 bg-white dark:bg-slate-900 shadow-sm hover:shadow-md transition-all duration-200"
              >
                <div className="relative h-72 overflow-hidden bg-slate-100 dark:bg-slate-800">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = FALLBACK_TEAM_IMAGE;
                    }}
                  />

                  <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-xl bg-slate-950/85 px-3 py-1 text-[11px] font-semibold text-blue-300 backdrop-blur-sm">
                    <FaStar className="h-3 w-3 text-blue-400" />
                    <span>{member.experience}</span>
                  </div>

                  <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    <a
                      href={member.socials.linkedin}
                      aria-label={`${member.name} LinkedIn`}
                      onClick={(e) => {
                        if (member.socials.linkedin === '#') {
                          e.preventDefault();
                        }
                      }}
                      className="flex h-9 w-9 items-center justify-center rounded-xl bg-white dark:bg-slate-900 text-blue-700 dark:text-blue-400 hover:bg-blue-600 hover:text-white shadow-sm transition-colors"
                    >
                      <FaLinkedinIn className="h-4 w-4" />
                    </a>

                    <a
                      href={`mailto:${member.socials.email}`}
                      aria-label={`Email ${member.name}`}
                      className="flex h-9 w-9 items-center justify-center rounded-xl bg-white dark:bg-slate-900 text-blue-700 dark:text-blue-400 hover:bg-blue-600 hover:text-white shadow-sm transition-colors"
                    >
                      <FaEnvelope className="h-4 w-4" />
                    </a>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between space-y-4 p-5 text-center">
                  <div>
                    <h4 className="text-lg font-bold text-black dark:text-white group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">
                      {member.name}
                    </h4>
                    <p className="mt-1 text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                      {member.role}
                    </p>
                    <p className="mt-2.5 line-clamp-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {member.bio}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-200 dark:border-slate-800 pt-3 text-xs text-slate-600 dark:text-slate-400">
                    <span className="truncate">{member.specialty}</span>
                    <button
                      type="button"
                      onClick={() => setSelectedMember(member)}
                      className="ml-2 flex shrink-0 items-center gap-1 font-bold text-blue-700 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300"
                    >
                      <span>Contact</span>
                      <FaArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* MODAL 1: PROPERTY TOUR REEL */}
      {isPlayingReel && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setIsPlayingReel(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="tour-modal-title"
            className="relative w-full max-w-2xl rounded-xl border border-slate-800 bg-slate-950 p-6 text-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsPlayingReel(false)}
              aria-label="Close property tour"
              className="absolute right-4 top-4 rounded-xl bg-slate-900 p-2 text-slate-400 hover:text-white transition-colors"
            >
              <FaTimes className="h-4 w-4" />
            </button>

            <h4
              id="tour-modal-title"
              className="mb-4 pr-10 text-lg font-bold text-blue-400"
            >
              RentNest Virtual Property Tour
            </h4>

            <div className="flex aspect-video items-center justify-center rounded-xl border border-slate-800 bg-slate-900 text-center p-6">
              <div className="space-y-3">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-blue-600 text-white">
                  <FaPlay className="ml-0.5 h-5 w-5" />
                </div>
                <p className="text-sm font-medium text-slate-300">
                  Add your property tour video here.
                </p>
              </div>
            </div>

            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={() => setIsPlayingReel(false)}
                className="rounded-xl bg-blue-600 hover:bg-blue-700 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors"
              >
                Close Tour
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: TEAM MEMBER DIRECT CONTACT */}
      {selectedMember && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setSelectedMember(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="member-contact-title"
            className="relative w-full max-w-md rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 text-black dark:text-slate-100 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedMember(null)}
              aria-label="Close contact modal"
              className="absolute right-4 top-4 rounded-xl bg-slate-100 dark:bg-slate-800 p-2 text-slate-600 dark:text-slate-300 hover:text-black dark:hover:text-white transition-colors"
            >
              <FaTimes className="h-4 w-4" />
            </button>

            <div className="mb-4 flex items-center gap-4">
              <img
                src={selectedMember.image}
                alt={selectedMember.name}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = FALLBACK_TEAM_IMAGE;
                }}
                className="h-14 w-14 rounded-xl border border-blue-600 object-cover object-top"
              />
              <div className="pr-6">
                <h4
                  id="member-contact-title"
                  className="text-base font-bold text-black dark:text-white"
                >
                  {selectedMember.name}
                </h4>
                <p className="text-xs font-bold uppercase text-blue-700 dark:text-blue-400">
                  {selectedMember.role}
                </p>
              </div>
            </div>

            <p className="mb-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
              Send a direct message regarding apartment availability, services,
              or rental bookings.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert(
                  `Message draft prepared for ${selectedMember.name}. Connect your backend API to send messages.`,
                );
              }}
              className="space-y-3"
            >
              <div>
                <label
                  htmlFor="team-contact-name"
                  className="mb-1 block text-xs font-bold text-black dark:text-slate-200"
                >
                  Your Full Name
                </label>
                <input
                  id="team-contact-name"
                  name="name"
                  type="text"
                  required
                  placeholder="Your name"
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-xs text-black dark:text-white focus:border-blue-600 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="team-contact-email"
                  className="mb-1 block text-xs font-bold text-black dark:text-slate-200"
                >
                  Your Email Address
                </label>
                <input
                  id="team-contact-email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-xs text-black dark:text-white focus:border-blue-600 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="team-contact-message"
                  className="mb-1 block text-xs font-bold text-black dark:text-slate-200"
                >
                  Message
                </label>
                <textarea
                  id="team-contact-message"
                  name="message"
                  rows={3}
                  required
                  placeholder="Write your message..."
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-xs text-black dark:text-white focus:border-blue-600 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-blue-600 hover:bg-blue-700 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}