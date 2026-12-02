'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  FaMapMarkerAlt,
  FaHome,
  FaSearch,
  FaFilter,
  FaChevronLeft,
  FaChevronRight,
  FaRedo,
  FaEye,
} from 'react-icons/fa';

interface Category {
  name: string;
}

interface Property {
  id: string;
  title: string;
  description: string;
  location: string;
  images?: string[];
  pricePerMonth: number;
  amenities: string[];
  isAvailable: boolean;
  landlordId: string;
  categoryId: string;
  createdAt: string;
  updatedAt: string;
  category?: Category;
}

const API_URL = (
  process.env.NEXT_PUBLIC_API_URL || 'https://prisma-project-tau-dun.vercel.app/api'
).replace(/\/$/, '');

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=800';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.07 },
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

export default function PropertiesPage() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [retryCount, setRetryCount] = useState(0);

  // Filters
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('');
  const [maxPrice, setMaxPrice] = useState<number | null>(null);

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;

  useEffect(() => {
    let ignore = false;

    const loadProperties = async () => {
      try {
        setLoading(true);
        setError('');

        const params = new URLSearchParams();
        if (location.trim()) {
          params.append('location', location.trim());
        }
        if (maxPrice !== null && maxPrice > 0) {
          params.append('maxPrice', maxPrice.toString());
        }

        const queryString = params.toString();
        const url = queryString
          ? `${API_URL}/properties?${queryString}`
          : `${API_URL}/properties`;

        const response = await fetch(url, {
          method: 'GET',
          cache: 'no-store',
        });

        if (!response.ok) {
          throw new Error('Failed to fetch properties');
        }

        const result = await response.json();

        if (!ignore) {
          if (result.success) {
            setProperties(Array.isArray(result.data) ? result.data : []);
            setError('');
            setCurrentPage(1);
          } else {
            setProperties([]);
            setError(result.message || 'Failed to load properties');
          }
        }
      } catch (err) {
        if (!ignore) {
          console.error('Property fetch error:', err);
          setError('Something went wrong while loading properties.');
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    loadProperties();

    return () => {
      ignore = true;
    };
  }, [location, maxPrice, retryCount]);

  const filteredProperties = properties.filter((property) => {
    const searchText = search.trim().toLowerCase();
    if (!searchText) return true;

    return (
      property.title.toLowerCase().includes(searchText) ||
      property.location.toLowerCase().includes(searchText) ||
      (property.category?.name || '').toLowerCase().includes(searchText)
    );
  });

  // Pagination Logic
  const totalPages = Math.max(1, Math.ceil(filteredProperties.length / itemsPerPage));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * itemsPerPage;
  const currentProperties = filteredProperties.slice(
    startIndex,
    startIndex + itemsPerPage,
  );

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-black dark:text-slate-100 px-4 py-10 sm:py-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="mb-8">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-blue-700 dark:text-blue-400">
            <FaHome className="w-3.5 h-3.5" />
            Verified Listings
          </span>
          <h1 className="mt-1.5 text-3xl md:text-4xl font-extrabold tracking-tight text-black dark:text-white">
            Explore{' '}
            <span className="text-blue-700 dark:text-blue-400">Properties</span>
          </h1>
          <p className="text-slate-600 dark:text-slate-400 mt-2 text-sm sm:text-base">
            Find your perfect rental property.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Filter */}
          <aside className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs h-fit space-y-6 transition-colors duration-300">
            <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-4">
              <FaFilter className="w-4 h-4 text-blue-700 dark:text-blue-400" />
              <h2 className="font-bold text-black dark:text-white">Filters</h2>
            </div>

            {/* Search */}
            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase mb-2">
                Search
              </label>
              <div className="relative">
                <FaSearch className="w-3.5 h-3.5 absolute left-3.5 top-3.5 text-slate-400 dark:text-slate-500" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder="Search property..."
                  className="w-full pl-9 pr-3 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-black dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-600 transition-all"
                />
              </div>
            </div>

            {/* Location */}
            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase mb-2">
                Location
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Dhanmondi, Gulshan..."
                className="w-full px-3.5 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-black dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-600 transition-all"
              />
            </div>

            {/* Max Price */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase">
                  Max Rent
                </label>
                <span className="text-xs font-bold text-blue-700 dark:text-blue-400">
                  {maxPrice !== null && maxPrice > 0
                    ? `৳${maxPrice.toLocaleString()}`
                    : 'Any'}
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="150000"
                step="5000"
                value={maxPrice !== null ? maxPrice : 0}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setMaxPrice(val > 0 ? val : null);
                }}
                className="w-full accent-blue-600 cursor-pointer"
              />
            </div>

            {/* Reset */}
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setLocation('');
                setMaxPrice(null);
                setCurrentPage(1);
              }}
              className="w-full py-2.5 text-xs font-bold text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 rounded-xl hover:bg-blue-100 dark:hover:bg-blue-900/60 transition cursor-pointer"
            >
              Reset Filters
            </button>
          </aside>

          {/* Main List */}
          <main className="lg:col-span-3 space-y-8">
            {/* Loading */}
            {loading && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[1, 2, 3, 4].map((item) => (
                  <div
                    key={item}
                    className="bg-white dark:bg-slate-900 rounded-xl h-96 animate-pulse border border-slate-200 dark:border-slate-800"
                  />
                ))}
              </div>
            )}

            {/* Error */}
            {!loading && error && (
              <div className="text-center py-16 px-6 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs transition-colors">
                <p className="text-red-600 dark:text-red-400 font-bold text-sm sm:text-base">
                  {error}
                </p>
                <button
                  type="button"
                  onClick={() => setRetryCount((c) => c + 1)}
                  className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition cursor-pointer"
                >
                  <FaRedo className="w-3 h-3" />
                  <span>Try Again</span>
                </button>
              </div>
            )}

            {/* No Data */}
            {!loading && !error && filteredProperties.length === 0 && (
              <div className="text-center py-16 px-6 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs transition-colors">
                <FaHome className="w-10 h-10 text-blue-700 dark:text-blue-400 mx-auto mb-3 opacity-70" />
                <p className="text-black dark:text-white font-bold">
                  No properties match your filter.
                </p>
              </div>
            )}

            {/* Property Cards */}
            {!loading && !error && currentProperties.length > 0 && (
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                {currentProperties.map((property) => {
                  const coverImage =
                    Array.isArray(property.images) && property.images.length > 0
                      ? property.images[0]
                      : FALLBACK_IMAGE;

                  return (
                    <motion.div
                      key={property.id}
                      variants={cardVariants}
                      whileHover={{ y: -4 }}
                      transition={{ duration: 0.2 }}
                      className="group bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-blue-600 dark:hover:border-blue-400 shadow-xs hover:shadow-md overflow-hidden transition-all duration-200 flex flex-col justify-between"
                    >
                      <div>
                        {/* Top Image with Category Pill & Status/Eye Badge */}
                        <div className="relative h-56 w-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                          <img
                            src={coverImage}
                            alt={property.title}
                            onError={(e) => {
                              e.currentTarget.onerror = null;
                              e.currentTarget.src = FALLBACK_IMAGE;
                            }}
                            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />

                          {property.category?.name && (
                            <span className="absolute top-3.5 left-3.5 rounded-xl bg-blue-600 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white shadow-xs">
                              {property.category.name}
                            </span>
                          )}

                          <span
                            title={
                              property.isAvailable ? 'Available' : 'Not Available'
                            }
                            className="absolute top-3.5 right-3.5 inline-flex items-center gap-1 rounded-xl bg-black/65 px-2.5 py-1.5 text-[11px] font-semibold text-white backdrop-blur-xs"
                          >
                            <FaEye className="w-3 h-3" />
                            <span>
                              {property.isAvailable ? 'Available' : 'Booked'}
                            </span>
                          </span>
                        </div>

                        {/* Card Body (Only Existing Code Fields) */}
                        <div className="p-5">
                          <h3 className="font-extrabold text-black dark:text-white text-lg sm:text-xl group-hover:text-blue-700 dark:group-hover:text-blue-400 transition line-clamp-1">
                            {property.title}
                          </h3>

                          <p className="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
                            <FaMapMarkerAlt className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 shrink-0" />
                            <span className="truncate">{property.location}</span>
                          </p>

                          <div className="mt-3 flex items-baseline gap-1.5">
                            <span className="text-xl sm:text-2xl font-extrabold text-blue-700 dark:text-blue-400">
                              ৳{property.pricePerMonth.toLocaleString()}
                            </span>
                            <span className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400">
                              / month
                            </span>
                          </div>

                          <p className="mt-3 text-xs sm:text-sm text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                            {property.description}
                          </p>
                        </div>
                      </div>

                      {/* Divider + Full-Width Action Button */}
                      <div className="px-5 pb-5 pt-3 border-t border-slate-100 dark:border-slate-800">
                        <Link
                          href={`/properties/${property.id}`}
                          className="block w-full text-center rounded-xl bg-black dark:bg-blue-600 hover:bg-blue-700 dark:hover:bg-blue-500 py-3 text-xs sm:text-sm font-bold text-white transition-colors"
                        >
                          View Details
                        </Link>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            )}

            {/* Pagination Controls */}
            {!loading && !error && filteredProperties.length > 0 && totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 pt-6">
                <button
                  type="button"
                  onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                  disabled={safePage === 1}
                  className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-black dark:text-slate-200 hover:border-blue-600 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
                  aria-label="Previous Page"
                >
                  <FaChevronLeft className="w-3.5 h-3.5" />
                </button>

                {Array.from({ length: totalPages }, (_, index) => {
                  const pageNumber = index + 1;
                  return (
                    <button
                      type="button"
                      key={pageNumber}
                      onClick={() => setCurrentPage(pageNumber)}
                      className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
                        safePage === pageNumber
                          ? 'bg-blue-600 text-white shadow-xs'
                          : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-black dark:text-slate-200 hover:border-blue-600'
                      }`}
                    >
                      {pageNumber}
                    </button>
                  );
                })}

                <button
                  type="button"
                  onClick={() =>
                    setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                  }
                  disabled={safePage === totalPages}
                  className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-black dark:text-slate-200 hover:border-blue-600 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
                  aria-label="Next Page"
                >
                  <FaChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}