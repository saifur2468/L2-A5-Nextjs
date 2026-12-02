// 'use client';

// import Image from 'next/image';
// import Link from 'next/link';
// import { MapPin, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
// import { motion } from 'framer-motion';
// import { useRef } from 'react';

// // 1. Data Type Definition
// export interface PopularLocation {
//   id: string;
//   name: string;
//   city: string;
//   propertiesCount: number;
//   image: string;
//   slug: string;
// }

// // 2. Popular Locations Mock Data
// export const popularLocations: PopularLocation[] = [
//   {
//     id: '1',
//     name: 'Gulshan & Banani',
//     city: 'Dhaka',
//     propertiesCount: 142,
//     image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=800',
//     slug: 'Gulshan',
//   },
//   {
//     id: '2',
//     name: 'Dhanmondi',
//     city: 'Dhaka',
//     propertiesCount: 98,
//     image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=800',
//     slug: 'Dhanmondi',
//   },
//   {
//     id: '3',
//     name: 'Uttara',
//     city: 'Dhaka',
//     propertiesCount: 115,
//     image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800',
//     slug: 'Uttara',
//   },
//   {
//     id: '4',
//     name: 'Agrabad',
//     city: 'Chittagong',
//     propertiesCount: 64,
//     image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800',
//     slug: 'Chittagong',
//   },
//   {
//     id: '5',
//     name: 'Zindabazar',
//     city: 'Sylhet',
//     propertiesCount: 45,
//     image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=800',
//     slug: 'Sylhet',
//   },
//   {
//     id: '6',
//     name: 'Mirpur',
//     city: 'Dhaka',
//     propertiesCount: 88,
//     image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800',
//     slug: 'Mirpur',
//   },
// ];

// // 3. Main Popular Locations Component
// export default function PopularLocations() {
//   const scrollRef = useRef<HTMLDivElement>(null);

//   // Manual Scroll Handlers
//   const handleScroll = (direction: 'left' | 'right') => {
//     if (scrollRef.current) {
//       const { scrollLeft, clientWidth } = scrollRef.current;
//       const scrollAmount = clientWidth * 0.75;
//       scrollRef.current.scrollTo({
//         left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
//         behavior: 'smooth',
//       });
//     }
//   };

//   return (
//     <section className="py-16 bg-slate-50/50 dark:bg-gray-950 transition-colors duration-300 overflow-hidden">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
//         {/* Section Header */}
//         <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
//           <div>
//             <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-100 dark:border-indigo-900/50 text-indigo-600 dark:text-indigo-400 text-xs font-semibold uppercase tracking-wider mb-3">
//               <MapPin className="w-3.5 h-3.5" /> Explore Cities
//             </div>
//             <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
//               Popular Locations
//             </h2>
//             <p className="mt-2 text-slate-600 dark:text-slate-400 text-base max-w-xl">
//               Find your dream apartment in Bangladesh’s most sought-after neighborhoods and thriving hubs.
//             </p>
//           </div>

//           {/* Slider Navigation Buttons */}
//           <div className="mt-6 md:mt-0 flex items-center gap-3">
//             <button
//               onClick={() => handleScroll('left')}
//               className="p-2.5 rounded-full bg-white dark:bg-gray-900 border border-slate-200 dark:border-gray-800 text-slate-700 dark:text-slate-200 hover:bg-indigo-600 hover:text-white hover:border-indigo-600 dark:hover:bg-indigo-600 dark:hover:border-indigo-600 shadow-sm transition-all duration-300"
//               aria-label="Scroll left"
//             >
//               <ChevronLeft className="w-5 h-5" />
//             </button>
//             <button
//               onClick={() => handleScroll('right')}
//               className="p-2.5 rounded-full bg-white dark:bg-gray-900 border border-slate-200 dark:border-gray-800 text-slate-700 dark:text-slate-200 hover:bg-indigo-600 hover:text-white hover:border-indigo-600 dark:hover:bg-indigo-600 dark:hover:border-indigo-600 shadow-sm transition-all duration-300"
//               aria-label="Scroll right"
//             >
//               <ChevronRight className="w-5 h-5" />
//             </button>
            
//             <Link
//               href="/properties"
//               className="ml-2 inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors group"
//             >
//               View All
//               <ArrowUpRight className="w-4 h-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
//             </Link>
//           </div>
//         </div>

//         {/* Animated Horizontal Slider */}
//         <div
//           ref={scrollRef}
//           className="flex items-center gap-6 overflow-x-auto scrollbar-none scroll-smooth pb-4 pt-1 px-1 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8"
//           style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
//         >
//           {popularLocations.map((loc, idx) => (
//             <motion.div
//               key={loc.id}
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.4, delay: idx * 0.1 }}
//               viewport={{ once: true }}
//               className="min-w-[280px] sm:min-w-[340px] md:min-w-[360px] flex-shrink-0"
//             >
//               <Link
//                 href={`/properties?search=${encodeURIComponent(loc.slug)}`}
//                 className="group relative h-80 rounded-2xl overflow-hidden shadow-sm dark:shadow-gray-900/40 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1.5 block border border-slate-200/60 dark:border-gray-800"
//               >
//                 {/* Background Image */}
//                 <Image
//                   src={loc.image}
//                   alt={loc.name}
//                   fill
//                   sizes="(max-width: 640px) 280px, 360px"
//                   className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
//                 />

//                 {/* Dark Gradient Overlay */}
//                 <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent transition-opacity group-hover:from-slate-950/95" />

//                 {/* City Badge */}
//                 <div className="absolute top-4 left-4">
//                   <span className="px-3 py-1 rounded-full bg-white/20 dark:bg-black/30 backdrop-blur-md text-white text-xs font-medium border border-white/30">
//                     {loc.city}
//                   </span>
//                 </div>

//                 {/* Card Footer Content */}
//                 <div className="absolute bottom-0 inset-x-0 p-6 flex justify-between items-end">
//                   <div>
//                     <h3 className="text-xl font-bold text-white group-hover:text-indigo-200 transition-colors">
//                       {loc.name}
//                     </h3>
//                     <p className="text-sm text-slate-300 mt-1">
//                       {loc.propertiesCount} Available Rentals
//                     </p>
//                   </div>

//                   <div className="w-10 h-10 rounded-full bg-white/20 dark:bg-black/30 backdrop-blur-md flex items-center justify-center text-white border border-white/30 group-hover:bg-indigo-600 group-hover:border-indigo-600 transition-all duration-300">
//                     <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
//                   </div>
//                 </div>
//               </Link>
//             </motion.div>
//           ))}
//         </div>

//       </div>
//     </section>
//   );
// }





















'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaArrowRight } from 'react-icons/fa';

interface PopularPlace {
  location: string;
  count: number;
  startingPrice?: number;
}

const DEFAULT_LOCATIONS = [
  'Gulshan, Dhaka',
  'Dhanmondi, Dhaka',
  'Mirpur, Dhaka',
  'Mohammadpur, Dhaka',
  'Uttara, Dhaka',
  'Khilkhet, Dhaka',
  'Badda, Dhaka',
  'Vatara, Dhaka',
  'Rampura, Dhaka',
  'Banani, Dhaka',
  'Bashundhara, Dhaka',
  'Motijheel, Dhaka',
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: 'easeOut' as const },
  },
};

export default function PopularPlacesSection() {
  const [places, setPlaces] = useState<PopularPlace[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function loadPopularPlaces() {
      try {
        // 1) Try our Next.js route first (aggregates from backend API)
        const aggRes = await fetch('/api/popular-places', {
          cache: 'no-store',
        });

        if (aggRes.ok) {
          const aggJson = await aggRes.json();
          if (active && Array.isArray(aggJson?.data) && aggJson.data.length > 0) {
            setPlaces(aggJson.data);
            setLoading(false);
            return;
          }
        }

        // 2) Direct fallback: query /api/properties?location=... across locations
        const results = await Promise.all(
          DEFAULT_LOCATIONS.map(async (loc) => {
            const keyword = loc.split(',')[0].trim();
            const res = await fetch(
              `http://localhost:5000/api/properties?location=${encodeURIComponent(keyword)}`,
            );
            if (!res.ok) return { location: loc, count: 0 };
            const json = await res.json();
            const list = Array.isArray(json?.data) ? json.data : [];

            // Count exact/matching locations returned by backend
            const matchedCount = list.length;
            const prices = list
              .map((item: { pricePerMonth?: number }) => item.pricePerMonth)
              .filter((p: unknown): p is number => typeof p === 'number');

            return {
              location: loc,
              count: matchedCount,
              startingPrice: prices.length > 0 ? Math.min(...prices) : undefined,
            };
          }),
        );

        const sorted = results
          .filter((item) => item.count > 0)
          .sort((a, b) => b.count - a.count);

        if (active) {
          setPlaces(sorted);
        }
      } catch (error) {
        console.error('Failed to load popular places:', error);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadPopularPlaces();
    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      id="popular-places"
      aria-labelledby="popular-places-heading"
      className="bg-white dark:bg-slate-950 text-black dark:text-slate-100 py-16 sm:py-20 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2
            id="popular-places-heading"
            className="text-2xl sm:text-3xl font-extrabold tracking-tight text-black dark:text-white"
          >
            Most <span className="text-blue-700 dark:text-blue-400">popular places</span>
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            Locations ranked by highest number of available properties
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, idx) => (
              <div
                key={idx}
                className="h-24 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 animate-pulse"
              />
            ))}
          </div>
        ) : places.length === 0 ? (
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center text-sm text-slate-700 dark:text-slate-300">
            No properties found right now.
          </div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.12 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {places.map((place, index) => {
              const isTopLocation = index === 0;
              return (
                <motion.div key={place.location} variants={cardVariants}>
                  <Link
                    href={`/properties?location=${encodeURIComponent(place.location)}`}
                    className="group relative flex items-center justify-between rounded-xl border border-slate-200 dark:border-slate-800 hover:border-blue-600 dark:hover:border-blue-400 bg-white dark:bg-slate-900 hover:bg-blue-50/50 dark:hover:bg-slate-800/70 px-5 py-4 transition-all duration-200 hover:-translate-y-0.5 shadow-xs hover:shadow-md"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="truncate text-sm sm:text-base font-bold text-black dark:text-blue-400 group-hover:text-blue-800 dark:group-hover:text-blue-300 transition-colors">
                          {place.location}
                        </h3>
                        {isTopLocation && (
                          <span className="shrink-0 rounded-xl bg-blue-100 dark:bg-blue-950 px-2 py-0.5 text-[10px] font-bold text-blue-700 dark:text-blue-300">
                            Top #1
                          </span>
                        )}
                      </div>

                      <p className="mt-1 text-xs font-medium text-black dark:text-slate-300">
                        <span className="font-bold text-blue-700 dark:text-blue-400">
                          {place.count}
                        </span>{' '}
                        {place.count === 1 ? 'property' : 'properties'}
                        {typeof place.startingPrice === 'number' && (
                          <span className="text-slate-600 dark:text-slate-400">
                            {' '}
                            &middot; From ৳{place.startingPrice.toLocaleString()}
                          </span>
                        )}
                      </p>
                    </div>

                    <div className="ml-3 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-blue-50 dark:bg-blue-950/70 text-blue-700 dark:text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-200">
                      <FaMapMarkerAlt className="h-3.5 w-3.5 group-hover:hidden" />
                      <FaArrowRight className="hidden h-3.5 w-3.5 group-hover:block" />
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </div>
    </section>
  );
}