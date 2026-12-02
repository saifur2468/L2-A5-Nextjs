"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FaMapMarkerAlt,
  FaCheckCircle,
  FaArrowRight,
  FaHome,
  FaTag,
  FaRedo,
} from "react-icons/fa";

interface Property {
  id: string;
  title: string;
  description: string;
  location: string;
  images: string[];
  pricePerMonth: number;
  amenities: string[];
  isAvailable: boolean;
  categoryId: string;
  category: {
    name: string;
  };
}

interface PropertyResponse {
  success: boolean;
  message: string;
  data: Property[];
}

const API_URL = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api"
).replace(/\/$/, "");

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" as const },
  },
};

const FamilyHouseSection = () => {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const fetchFamilyHouses = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(`${API_URL}/properties`, {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Failed to fetch properties.");
        }

        const result: PropertyResponse = await response.json();

        if (!result.success) {
          throw new Error(result.message || "Something went wrong.");
        }

        const filteredProperties = (result.data || []).filter(
          (property) =>
            property.category?.name?.trim().toLowerCase() ===
              "family house" && property.isAvailable === true,
        );

        if (active) {
          setProperties(filteredProperties);
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load properties.",
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchFamilyHouses();
    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      id="family-houses"
      aria-labelledby="family-houses-heading"
      className="bg-white dark:bg-slate-950 text-black dark:text-slate-100 py-16 sm:py-20 transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            {/* <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-blue-700 dark:text-blue-400">
              <FaHome className="h-3.5 w-3.5" />
              Find Your Perfect Home
            </span> */}

            <h2
              id="family-houses-heading"
              className="mt-1.5 text-2xl flex items-center gap-2 sm:text-3xl md:text-4xl font-extrabold tracking-tight text-black dark:text-white"
            >
               <FaHome size={45} /> Explore{" "}
              <span className="text-blue-700 dark:text-blue-400">
                Family Houses
              </span>
            </h2>

            <p className="mt-2 max-w-xl text-xs sm:text-sm md:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              Discover comfortable and spacious family houses designed to make
              your everyday living better.
            </p>
          </div>

          <Link
            href="/properties?type=family%20house"
            className="group inline-flex items-center gap-2 self-start md:self-auto rounded-xl border border-blue-600 dark:border-blue-400 px-4 py-2.5 text-xs font-bold text-blue-700 dark:text-blue-400 hover:bg-blue-600 hover:text-white dark:hover:bg-blue-500 dark:hover:text-white transition-all duration-200"
          >
            <span>View All Properties</span>
            <FaArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
              >
                <div className="h-56 animate-pulse bg-slate-100 dark:bg-slate-800" />
                <div className="space-y-3 p-6">
                  <div className="h-4 w-1/3 animate-pulse rounded-xl bg-slate-100 dark:bg-slate-800" />
                  <div className="h-6 w-3/4 animate-pulse rounded-xl bg-slate-100 dark:bg-slate-800" />
                  <div className="h-4 w-full animate-pulse rounded-xl bg-slate-100 dark:bg-slate-800" />
                  <div className="h-10 w-full animate-pulse rounded-xl bg-slate-100 dark:bg-slate-800" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-6 py-12 text-center shadow-xs">
            <h3 className="text-lg font-extrabold text-black dark:text-white">
              Something went wrong!
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-blue-700 dark:text-blue-400">
              {error}
            </p>

            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-700 px-5 py-2.5 text-xs font-bold text-white transition-colors"
            >
              <FaRedo className="h-3 w-3" />
              <span>Try Again</span>
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && properties.length === 0 && (
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-6 py-14 text-center shadow-xs">
            <h3 className="text-xl font-extrabold text-black dark:text-white">
              No Family Houses Found
            </h3>
            <p className="mx-auto mt-2 max-w-md text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              There are currently no available family houses. Please check back
              later.
            </p>
          </div>
        )}

        {/* Family House Cards */}
        {!loading && !error && properties.length > 0 && (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.12 }}
            className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {properties.slice(0, 6).map((property) => {
              const imageSrc =
                property.images && property.images.length > 0
                  ? property.images[0]
                  : FALLBACK_IMAGE;

              return (
                <motion.div
                  key={property.id}
                  variants={cardVariants}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="group flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 hover:border-blue-600 dark:hover:border-blue-400 bg-white dark:bg-slate-900 shadow-xs hover:shadow-md transition-all duration-200"
                >
                  <div>
                    {/* Property Image */}
                    <div className="relative h-56 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                      <img
                        src={imageSrc}
                        alt={property.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = FALLBACK_IMAGE;
                        }}
                      />

                      <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-1 rounded-xl bg-blue-600 px-3 py-1 text-xs font-bold text-white shadow-xs">
                        <FaCheckCircle className="h-3 w-3" />
                        Available
                      </span>
                    </div>

                    {/* Property Information */}
                    <div className="p-6 pb-0">
                      <div className="mb-3 flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-xl bg-blue-50 dark:bg-blue-950/70 px-3 py-1 text-xs font-bold text-blue-700 dark:text-blue-400">
                          <FaTag className="h-3 w-3" />
                          {property.category?.name?.trim() || "Family House"}
                        </span>

                        <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                          {property.amenities?.length || 0} Amenities
                        </span>
                      </div>

                      <h3 className="line-clamp-1 text-lg font-extrabold text-black dark:text-white group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">
                        {property.title}
                      </h3>

                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-300">
                        <FaMapMarkerAlt className="h-3.5 w-3.5 text-blue-700 dark:text-blue-400 shrink-0" />
                        <span className="truncate">{property.location}</span>
                      </p>

                      <p className="mt-3 line-clamp-2 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                        {property.description}
                      </p>

                      {/* Amenities */}
                      {property.amenities?.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {property.amenities.slice(0, 3).map((amenity, idx) => (
                            <span
                              key={`${property.id}-${amenity}-${idx}`}
                              className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-2.5 py-1 text-[11px] font-medium text-black dark:text-slate-200"
                            >
                              {amenity}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Price and Details */}
                  <div className="m-6 mt-5 flex items-center justify-between gap-3 border-t border-slate-200 dark:border-slate-800 pt-4">
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Monthly Rent
                      </p>

                      <p className="mt-0.5 text-lg font-extrabold text-blue-700 dark:text-blue-400">
                        ৳{property.pricePerMonth.toLocaleString("en-BD")}
                        <span className="text-xs font-normal text-slate-600 dark:text-slate-400">
                          /month
                        </span>
                      </p>
                    </div>

                    <Link
                      href={`/properties/${property.id}`}
                      className="group/btn inline-flex items-center gap-1.5 rounded-xl bg-black dark:bg-blue-600 hover:bg-blue-700 dark:hover:bg-blue-500 px-4 py-2.5 text-xs font-bold text-white transition-colors"
                    >
                      <span>View Details</span>
                      <FaArrowRight className="h-3 w-3 transition-transform duration-200 group-hover/btn:translate-x-1" />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default FamilyHouseSection;