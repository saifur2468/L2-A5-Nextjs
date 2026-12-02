'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  FaMapMarkerAlt,
  FaCheckCircle,
  FaExclamationCircle,
  FaTimes,
  FaPaperPlane,
  FaCalendarAlt,
  FaCreditCard,
  FaClock,
  FaSpinner,
  FaRulerCombined,
  FaBed,
  FaBath,
  FaBuilding,
  FaBolt,
  FaTint,
  FaCar,
  FaArrowLeft,
  FaWifi,
} from 'react-icons/fa';

interface Category {
  name: string;
}

interface Landlord {
  name: string;
  email: string;
}

interface Property {
  id: string;
  title: string;
  description: string;
  location: string;
  images?: string[];
  pricePerMonth: number;
  amenities?: string[];
  isAvailable: boolean;
  landlordId: string;
  landlord?: Landlord | string;
  category?: Category | string;
  sqft?: number | null;
  beds?: number | null;
  baths?: number | null;
  balconies?: number | null;
  drawingRooms?: number | null;
  floorNumber?: string | null;
  hasLift?: boolean;
  hasParking?: boolean;
  serviceCharge?: number | null;
  electricityBillInfo?: string | null;
  waterBillInfo?: string | null;
}

interface RentalRequest {
  id: string;
  propertyId?: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
}

const API_URL = (
  process.env.NEXT_PUBLIC_API_URL || 'https://prisma-project-tau-dun.vercel.app/api'
).replace(/\/$/, '');

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1200';

export default function PropertyDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id as string;

  const [property, setProperty] = useState<Property | null>(null);
  const [existingRental, setExistingRental] = useState<RentalRequest | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Modal
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Messages
  const [successMsg, setSuccessMsg] = useState('');
  const [reqError, setReqError] = useState('');

  useEffect(() => {
    if (!id) return;
    let active = true;

    const fetchDetails = async () => {
      try {
        setLoading(true);
        setError('');

        const token = localStorage.getItem('token');

        const propertyRes = await fetch(`${API_URL}/properties/${id}`, {
          method: 'GET',
          cache: 'no-store',
        });

        if (!propertyRes.ok) {
          throw new Error('Failed to fetch property details');
        }

        const propertyResult = await propertyRes.json();
        if (!active) return;

        if (propertyResult.success && propertyResult.data) {
          setProperty(propertyResult.data);
        } else {
          setError('Property not found');
        }

        if (token) {
          try {
            const rentalsRes = await fetch(`${API_URL}/rentals`, {
              method: 'GET',
              headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'application/json',
              },
            });

            if (rentalsRes.ok && active) {
              const rentalsData = await rentalsRes.json();
              if (rentalsData.success && Array.isArray(rentalsData.data)) {
                const currentRequest = rentalsData.data.find(
                  (rental: RentalRequest) => rental.propertyId === id,
                );
                setExistingRental(currentRequest || null);
              }
            }
          } catch (rentalError) {
            console.error('Rental status fetch error:', rentalError);
          }
        }
      } catch (err) {
        if (active) {
          console.error('Property fetch error:', err);
          setError('Failed to load property details.');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchDetails();
    return () => {
      active = false;
    };
  }, [id]);

  const handleRentalRequest = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!startDate || !endDate) {
      setReqError('Please select both Start Date and End Date.');
      return;
    }

    setSubmitting(true);
    setReqError('');
    setSuccessMsg('');

    try {
      const token = localStorage.getItem('token');
      if (!token) {
        setReqError('You must be logged in as TENANT to submit a request.');
        setSubmitting(false);
        return;
      }

      const res = await fetch(`${API_URL}/rentals`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          propertyId: id,
          startDate,
          endDate,
        }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setSuccessMsg(data.message || 'Rental request submitted successfully!');
        setExistingRental({
          id: data.data.id,
          propertyId: id,
          status: 'PENDING',
        });
        setStartDate('');
        setEndDate('');
        setTimeout(() => {
          setIsModalOpen(false);
          setSuccessMsg('');
        }, 1500);
      } else {
        setReqError(data.message || 'Failed to submit rental request.');
      }
    } catch (err) {
      console.error('Request submission error:', err);
      setReqError('Connection error! Check if server is running.');
    } finally {
      setSubmitting(false);
    }
  };

  const handlePaymentRedirect = () => {
    if (!existingRental?.id) return;
    router.push(`/payment/checkout?rentalId=${existingRental.id}`);
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-white dark:bg-slate-950 transition-colors">
        <div className="flex flex-col items-center gap-3">
          <FaSpinner className="w-7 h-7 animate-spin text-blue-700 dark:text-blue-400" />
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Loading property details...
          </p>
        </div>
      </div>
    );
  }

  if (error || !property) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4 bg-white dark:bg-slate-950 transition-colors">
        <div className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xs p-8 text-center">
          <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-red-50 dark:bg-red-950/40 flex items-center justify-center">
            <FaExclamationCircle className="w-7 h-7 text-red-600 dark:text-red-400" />
          </div>
          <h2 className="text-xl font-extrabold text-black dark:text-white">
            Property Not Found
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            {error || 'The property you are looking for does not exist.'}
          </p>
          <button
            type="button"
            onClick={() => router.back()}
            className="mt-6 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold transition cursor-pointer"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  // Only the main image (first image) — extra gallery/thumbnails removed
  const mainImage =
    Array.isArray(property.images) && property.images.length > 0
      ? property.images[0]
      : FALLBACK_IMAGE;

  const categoryName =
    typeof property.category === 'string'
      ? property.category
      : property.category?.name || 'Property';

  const ownerName =
    typeof property.landlord === 'string'
      ? property.landlord
      : property.landlord?.name || 'Landlord';

  const ownerEmail =
    typeof property.landlord === 'object'
      ? property.landlord?.email || 'N/A'
      : 'N/A';

  const serviceChargeVal =
    property.serviceCharge !== undefined && property.serviceCharge !== null
      ? `৳${Number(property.serviceCharge).toLocaleString()} / mo`
      : 'N/A';

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-black dark:text-slate-100 px-4 py-8 transition-colors duration-300">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Top Back Button */}
        <div>
          <button
            type="button"
            onClick={() => router.back()}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-2 text-xs font-bold text-black dark:text-slate-200 hover:border-blue-600 transition cursor-pointer"
          >
            <FaArrowLeft className="w-3 h-3 text-blue-700 dark:text-blue-400" />
            <span>Back</span>
          </button>
        </div>

        {/* Main 12-Col Layout */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
        >
          {/* LEFT COLUMN (7 cols): Single Main Image + Description + Specs + Utilities + Amenities */}
          <div className="lg:col-span-7 space-y-6">
            {/* Single Main Photo Card (no extra thumbnails) */}
            <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs">
              <div className="relative h-72 sm:h-96 w-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <img
                  src={mainImage}
                  alt={property.title}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = FALLBACK_IMAGE;
                  }}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            </div>

            {/* Description Card */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs">
              <p className="text-[11px] font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                Overview
              </p>
              <h2 className="mt-1 text-lg font-extrabold text-black dark:text-white">
                Description
              </h2>
              <p className="mt-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {property.description}
              </p>
            </div>

            {/* Apartment Specifications Card */}
            {(property.sqft !== undefined && property.sqft !== null) ||
            (property.beds !== undefined && property.beds !== null) ||
            (property.baths !== undefined && property.baths !== null) ||
            (property.balconies !== undefined && property.balconies !== null) ||
            (property.drawingRooms !== undefined && property.drawingRooms !== null) ||
            property.floorNumber ? (
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs">
                <p className="text-[11px] font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                  Layout &amp; Floorplan
                </p>
                <h2 className="mt-1 text-lg font-extrabold text-black dark:text-white">
                  Apartment Specifications
                </h2>

                <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden divide-y sm:divide-y-0 sm:grid-rows-2 bg-slate-50/40 dark:bg-slate-800/30">
                  <div className="p-4 border-r border-b border-slate-200 dark:border-slate-800">
                    <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                      <span>Area</span>
                      <FaRulerCombined className="w-3.5 h-3.5 text-blue-700 dark:text-blue-400" />
                    </div>
                    <p className="mt-1.5 text-base sm:text-lg font-extrabold text-black dark:text-white">
                      {property.sqft ? `${property.sqft} sqft` : 'N/A'}
                    </p>
                  </div>

                  <div className="p-4 sm:border-r border-b border-slate-200 dark:border-slate-800">
                    <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                      <span>Beds</span>
                      <FaBed className="w-3.5 h-3.5 text-blue-700 dark:text-blue-400" />
                    </div>
                    <p className="mt-1.5 text-base sm:text-lg font-extrabold text-black dark:text-white">
                      {property.beds ?? 'N/A'}
                    </p>
                  </div>

                  <div className="p-4 border-r sm:border-r-0 border-b border-slate-200 dark:border-slate-800">
                    <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                      <span>Baths</span>
                      <FaBath className="w-3.5 h-3.5 text-blue-700 dark:text-blue-400" />
                    </div>
                    <p className="mt-1.5 text-base sm:text-lg font-extrabold text-black dark:text-white">
                      {property.baths ?? 'N/A'}
                    </p>
                  </div>

                  <div className="p-4 border-r border-slate-200 dark:border-slate-800">
                    <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                      <span>Balconies</span>
                      <FaBuilding className="w-3.5 h-3.5 text-blue-700 dark:text-blue-400" />
                    </div>
                    <p className="mt-1.5 text-base sm:text-lg font-extrabold text-black dark:text-white">
                      {property.balconies ?? 'N/A'}
                    </p>
                  </div>

                  <div className="p-4 border-r border-slate-200 dark:border-slate-800">
                    <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                      <span>Drawing Rooms</span>
                      <FaBuilding className="w-3.5 h-3.5 text-blue-700 dark:text-blue-400" />
                    </div>
                    <p className="mt-1.5 text-base sm:text-lg font-extrabold text-black dark:text-white">
                      {property.drawingRooms ?? 'N/A'}
                    </p>
                  </div>

                  <div className="p-4">
                    <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                      <span>Floor</span>
                      <FaBuilding className="w-3.5 h-3.5 text-blue-700 dark:text-blue-400" />
                    </div>
                    <p className="mt-1.5 text-base sm:text-lg font-extrabold text-black dark:text-white">
                      {property.floorNumber || 'N/A'}
                    </p>
                  </div>
                </div>
              </div>
            ) : null}

            {/* Utilities & Building Facilities Card */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs">
              <p className="text-[11px] font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                Monthly Ledger &amp; Building
              </p>
              <h2 className="mt-1 text-lg font-extrabold text-black dark:text-white">
                Utilities &amp; Building Facilities
              </h2>

              <div className="mt-4 divide-y divide-slate-200 dark:divide-slate-800 text-xs sm:text-sm">
                <div className="flex items-center justify-between py-3">
                  <span className="text-slate-600 dark:text-slate-400">
                    Service Charge
                  </span>
                  <span className="font-bold text-black dark:text-white">
                    {serviceChargeVal}
                  </span>
                </div>

                <div className="flex items-center justify-between py-3">
                  <span className="text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
                    <FaBolt className="w-3.5 h-3.5 text-blue-700 dark:text-blue-400" />
                    <span>Electricity</span>
                  </span>
                  <span className="font-bold text-black dark:text-white">
                    {property.electricityBillInfo || 'N/A'}
                  </span>
                </div>

                <div className="flex items-center justify-between py-3">
                  <span className="text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
                    <FaTint className="w-3.5 h-3.5 text-blue-700 dark:text-blue-400" />
                    <span>Water</span>
                  </span>
                  <span className="font-bold text-black dark:text-white">
                    {property.waterBillInfo || 'N/A'}
                  </span>
                </div>

                <div className="flex items-center justify-between py-3">
                  <span className="text-slate-600 dark:text-slate-400">Lift</span>
                  <span className="font-bold text-black dark:text-white">
                    {property.hasLift ? 'Available' : 'No'}
                  </span>
                </div>

                <div className="flex items-center justify-between py-3">
                  <span className="text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
                    <FaCar className="w-3.5 h-3.5 text-blue-700 dark:text-blue-400" />
                    <span>Parking</span>
                  </span>
                  <span className="font-bold text-blue-700 dark:text-blue-400">
                    {property.hasParking ? 'Available' : 'No'}
                  </span>
                </div>
              </div>
            </div>

            {/* Amenities Card */}
            {Array.isArray(property.amenities) && property.amenities.length > 0 && (
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs">
                <p className="text-[11px] font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                  Included Access
                </p>
                <h2 className="mt-1 text-lg font-extrabold text-black dark:text-white">
                  Amenities
                </h2>

                <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {property.amenities.map((amenity, index) => (
                    <div
                      key={`${amenity}-${index}`}
                      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 p-3.5"
                    >
                      <div className="flex items-center gap-2 font-bold text-xs sm:text-sm text-black dark:text-white">
                        <FaWifi className="w-3.5 h-3.5 text-blue-700 dark:text-blue-400 shrink-0" />
                        <span className="truncate">{amenity}</span>
                      </div>
                      <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                        Included with property
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* RIGHT COLUMN (5 cols): Sticky Summary & Action Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-6">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs space-y-5">
              {/* Top Meta + Availability */}
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-slate-500 dark:text-slate-400 truncate">
                  {categoryName} • {property.location}
                </span>
                <span
                  className={`inline-flex items-center gap-1 font-bold shrink-0 ${
                    property.isAvailable
                      ? 'text-blue-700 dark:text-blue-400'
                      : 'text-red-600 dark:text-red-400'
                  }`}
                >
                  <FaCheckCircle className="w-3.5 h-3.5" />
                  <span>{property.isAvailable ? 'Available' : 'Not Available'}</span>
                </span>
              </div>

              {/* Title & Location */}
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-black dark:text-white">
                  {property.title}
                </h1>
                <p className="mt-1.5 flex items-center gap-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  <FaMapMarkerAlt className="w-3.5 h-3.5 text-blue-700 dark:text-blue-400 shrink-0" />
                  <span>{property.location}</span>
                </p>
              </div>

              {/* Rent & Utility Strip */}
              <div className="border-t border-slate-200 dark:border-slate-800 pt-4">
                <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  Monthly Rent
                </p>
                <div className="mt-1 flex items-baseline gap-1.5">
                  <span className="text-2xl sm:text-3xl font-extrabold text-blue-700 dark:text-blue-400">
                    ৳{property.pricePerMonth?.toLocaleString('en-US')}
                  </span>
                  <span className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                    / month
                  </span>
                </div>
                <p className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                  Service Charge: {serviceChargeVal}
                  {property.waterBillInfo ? ` • Water: ${property.waterBillInfo}` : ''}
                  {property.electricityBillInfo
                    ? ` • Electricity: ${property.electricityBillInfo}`
                    : ''}
                </p>
              </div>

              {/* Key-Value Summary Box */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 divide-y divide-slate-200 dark:divide-slate-800 text-xs sm:text-sm">
                <div className="flex items-center justify-between px-4 py-2.5">
                  <span className="text-slate-500 dark:text-slate-400">Category</span>
                  <span className="font-bold text-black dark:text-white">
                    {categoryName}
                  </span>
                </div>
                <div className="flex items-center justify-between px-4 py-2.5">
                  <span className="text-slate-500 dark:text-slate-400">Owner</span>
                  <span className="font-bold text-black dark:text-white">
                    {ownerName}
                  </span>
                </div>
                <div className="flex items-center justify-between px-4 py-2.5">
                  <span className="text-slate-500 dark:text-slate-400">Availability</span>
                  <span className="font-bold text-black dark:text-white">
                    {property.isAvailable ? 'Available' : 'Not Available'}
                  </span>
                </div>
                <div className="flex items-center justify-between px-4 py-2.5 gap-3">
                  <span className="text-slate-500 dark:text-slate-400 shrink-0">
                    Contact
                  </span>
                  <span className="font-bold text-black dark:text-white truncate">
                    {ownerEmail}
                  </span>
                </div>
              </div>

              {/* Action CTA */}
              <div className="pt-1">
                {existingRental?.status === 'PENDING' ? (
                  <button
                    type="button"
                    disabled
                    className="w-full py-3.5 px-5 rounded-xl font-bold text-white bg-blue-400 flex items-center justify-center gap-2 cursor-not-allowed text-xs sm:text-sm"
                  >
                    <FaClock className="w-4 h-4 animate-pulse" />
                    <span>Request Pending</span>
                  </button>
                ) : existingRental?.status === 'APPROVED' ? (
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-center gap-1.5 rounded-xl bg-blue-50 dark:bg-blue-950/60 py-2 text-xs font-bold text-blue-700 dark:text-blue-400">
                      <FaCheckCircle className="w-3.5 h-3.5" />
                      <span>Request Approved!</span>
                    </div>
                    <button
                      type="button"
                      onClick={handlePaymentRedirect}
                      className="w-full py-3.5 px-5 rounded-xl font-bold text-white bg-blue-600 hover:bg-blue-700 transition flex items-center justify-center gap-2 cursor-pointer text-xs sm:text-sm"
                    >
                      <FaCreditCard className="w-4 h-4" />
                      <span>Pay Now</span>
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setReqError('');
                      setSuccessMsg('');
                      setIsModalOpen(true);
                    }}
                    disabled={!property.isAvailable}
                    className={`w-full py-3.5 px-5 rounded-xl font-bold text-white transition flex items-center justify-center gap-2 text-xs sm:text-sm ${
                      property.isAvailable
                        ? 'bg-black dark:bg-blue-600 hover:bg-blue-700 dark:hover:bg-blue-500 cursor-pointer'
                        : 'bg-slate-400 dark:bg-slate-700 cursor-not-allowed'
                    }`}
                  >
                    {property.isAvailable
                      ? existingRental?.status === 'REJECTED'
                        ? 'Request Again'
                        : 'Request to Rent'
                      : 'Not Available'}
                  </button>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Rental Request Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4"
          onClick={() => {
            setIsModalOpen(false);
            setReqError('');
            setSuccessMsg('');
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-full max-w-md rounded-xl shadow-xl overflow-hidden transition-colors"
          >
            <div className="flex justify-between items-center p-6 border-b border-slate-200 dark:border-slate-800">
              <h3 className="font-extrabold text-lg text-black dark:text-white">
                Request to Rent
              </h3>
              <button
                type="button"
                onClick={() => {
                  setIsModalOpen(false);
                  setReqError('');
                  setSuccessMsg('');
                }}
                className="text-slate-500 hover:text-black dark:hover:text-white p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer transition-colors"
              >
                <FaTimes className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleRentalRequest} className="p-6 space-y-4">
              {successMsg && (
                <div className="bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400 p-3 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2">
                  <FaCheckCircle className="w-4 h-4 shrink-0" />
                  <span>{successMsg}</span>
                </div>
              )}

              {reqError && (
                <div className="bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400 p-3 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2">
                  <FaExclamationCircle className="w-4 h-4 shrink-0" />
                  <span>{reqError}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase mb-2">
                  <span className="flex items-center gap-1.5">
                    <FaCalendarAlt className="w-3.5 h-3.5 text-blue-700 dark:text-blue-400" />
                    <span>Start Date</span>
                  </span>
                </label>
                <input
                  type="date"
                  required
                  min={new Date().toISOString().split('T')[0]}
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full p-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-600 transition"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase mb-2">
                  <span className="flex items-center gap-1.5">
                    <FaCalendarAlt className="w-3.5 h-3.5 text-blue-700 dark:text-blue-400" />
                    <span>End Date</span>
                  </span>
                </label>
                <input
                  type="date"
                  required
                  min={startDate || new Date().toISOString().split('T')[0]}
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full p-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-600 transition"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsModalOpen(false);
                    setReqError('');
                    setSuccessMsg('');
                  }}
                  className="w-1/2 py-3 rounded-xl font-bold text-black dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition text-xs sm:text-sm cursor-pointer"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-1/2 py-3 rounded-xl font-bold text-white bg-blue-600 hover:bg-blue-700 transition text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {submitting ? (
                    <>
                      <FaSpinner className="w-4 h-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Confirm Request</span>
                      <FaPaperPlane className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}