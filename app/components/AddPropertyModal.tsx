
'use client';

import React, { useState, useEffect } from 'react';
import {
  FaChevronDown,
  FaSpinner,
  FaCloudUploadAlt,
  FaTimes,
  FaHome,
  FaBuilding,
  FaWallet,
  FaBolt,
  FaTint,
  FaCar,
  FaCheckCircle,
} from 'react-icons/fa';

const API_BASE = 'https://prisma-project-tau-dun.vercel.app/api';

const MAX_IMAGES = 10;
const MAX_FILE_SIZE = 5 * 1024 * 1024;

const ALLOWED_IMAGE_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
];

interface Category {
  id: string;
  name: string;
}

interface AddPropertyModalProps {
  isOpen?: boolean;
  categories?: Category[];
  onClose: () => void;
  onSuccess?: () => void;
  showToast?: (message: string, type?: 'success' | 'error') => void;
}

interface FormDataState {
  title: string;
  description: string;
  pricePerMonth: string;
  location: string;
  categoryId: string;
  amenities: string;
  sqft: string;
  beds: string;
  baths: string;
  balconies: string;
  drawingRooms: string;
  floorNumber: string;
  totalFloors: string;
  hasLift: boolean;
  serviceCharge: string;
  electricityBillInfo: string;
  waterBillInfo: string;
  hasParking: boolean;
  isAvailable: boolean;
}

const initialFormData: FormDataState = {
  title: '',
  description: '',
  pricePerMonth: '',
  location: '',
  categoryId: '',
  amenities: '',
  sqft: '',
  beds: '',
  baths: '',
  balconies: '',
  drawingRooms: '',
  floorNumber: '',
  totalFloors: '',
  hasLift: false,
  serviceCharge: '',
  electricityBillInfo: '',
  waterBillInfo: '',
  hasParking: false,
  isAvailable: true,
};

export default function AddPropertyModal({
  isOpen = true,
  categories: initialCategories = [],
  onClose,
  onSuccess,
  showToast,
}: AddPropertyModalProps) {
  const [loading, setLoading] = useState(false);

  const [categories, setCategories] =
    useState<Category[]>(initialCategories);

  const [fetchingCategories, setFetchingCategories] =
    useState(initialCategories.length === 0);

  const [formData, setFormData] =
    useState<FormDataState>(initialFormData);

  const [images, setImages] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);

  const [error, setError] = useState('');

  // Fetch categories
  useEffect(() => {
    if (!isOpen) return;

    if (initialCategories.length > 0) {
      setCategories(initialCategories);
      setFetchingCategories(false);
      return;
    }

    let active = true;

    const fetchCategories = async () => {
      try {
        setFetchingCategories(true);

        const res = await fetch(`${API_BASE}/categories`);
        const result = await res.json();

        if (active && res.ok && result.success) {
          setCategories(result.data || []);
        } else if (active) {
          setError(result.message || 'Unable to load categories.');
        }
      } catch {
        if (active) {
          setError('Unable to load categories.');
        }
      } finally {
        if (active) {
          setFetchingCategories(false);
        }
      }
    };

    fetchCategories();

    return () => {
      active = false;
    };
  }, [isOpen, initialCategories]);

  // Cleanup preview URLs when component unmounts
  useEffect(() => {
    return () => {
      imagePreviews.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [imagePreviews]);

  if (!isOpen) return null;

  // Form input handler
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value, type } = e.target;

    if (type === 'checkbox') {
      const target = e.target as HTMLInputElement;

      setFormData((prev) => ({
        ...prev,
        [name]: target.checked,
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  // Image selection handler
  const handleImageChange = (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const selectedFiles = Array.from(e.target.files || []);

    if (!selectedFiles.length) return;

    setError('');

    const validFiles: File[] = [];
    const currentImages = [...images];

    for (const file of selectedFiles) {
      if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
        setError('Only JPG, JPEG and WEBP images are allowed.');
        continue;
      }

      if (file.size > MAX_FILE_SIZE) {
        setError(`${file.name} exceeds the 5MB file size limit.`);
        continue;
      }

      const duplicate = currentImages.some(
        (existing) =>
          existing.name === file.name &&
          existing.size === file.size &&
          existing.lastModified === file.lastModified,
      );

      if (duplicate) {
        continue;
      }

      if (currentImages.length + validFiles.length >= MAX_IMAGES) {
        setError('Maximum 10 images allowed.');
        break;
      }

      validFiles.push(file);
    }

    if (validFiles.length > 0) {
      setImages((prev) => [...prev, ...validFiles]);

      setImagePreviews((prev) => [
        ...prev,
        ...validFiles.map((file) => URL.createObjectURL(file)),
      ]);
    }

    // Allow selecting the same file again after removing it
    e.target.value = '';
  };

  // Remove image
  const removeImage = (index: number) => {
    URL.revokeObjectURL(imagePreviews[index]);

    setImages((prev) =>
      prev.filter((_, i) => i !== index),
    );

    setImagePreviews((prev) =>
      prev.filter((_, i) => i !== index),
    );
  };

  // Reset form
  const resetForm = () => {
    imagePreviews.forEach((url) => URL.revokeObjectURL(url));

    setFormData(initialFormData);
    setImages([]);
    setImagePreviews([]);
    setError('');
  };

  // Submit property
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (loading) return;

    setError('');

    // Required field validation
    if (
      !formData.title.trim() ||
      !formData.description.trim() ||
      !formData.location.trim() ||
      !formData.pricePerMonth ||
      !formData.categoryId
    ) {
      setError('Please fill in all required fields.');
      return;
    }

    if (Number(formData.pricePerMonth) <= 0) {
      setError('Please enter a valid monthly rent.');
      return;
    }

    if (images.length === 0) {
      setError('Please upload at least one property image.');
      return;
    }

    const token = localStorage.getItem('token');

    if (!token) {
      setError('Please login first.');
      return;
    }

    setLoading(true);

    try {
      const body = new FormData();

      // Basic information
      body.append('title', formData.title.trim());
      body.append('description', formData.description.trim());
      body.append('location', formData.location.trim());
      body.append('pricePerMonth', formData.pricePerMonth);
      body.append('categoryId', formData.categoryId);

      // Amenities
      const amenities = formData.amenities
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean);

      body.append('amenities', JSON.stringify(amenities));

      // Apartment information
      body.append('sqft', formData.sqft);
      body.append('beds', formData.beds);
      body.append('baths', formData.baths);
      body.append('balconies', formData.balconies);
      body.append('drawingRooms', formData.drawingRooms);
      body.append('floorNumber', formData.floorNumber);
      body.append('totalFloors', formData.totalFloors);

      // Facilities
      body.append('hasLift', String(formData.hasLift));
      body.append('hasParking', String(formData.hasParking));
      body.append('isAvailable', String(formData.isAvailable));

      // Utility charges
      body.append('serviceCharge', formData.serviceCharge);
      body.append('electricityBillInfo', formData.electricityBillInfo);
      body.append('waterBillInfo', formData.waterBillInfo);

      // Cloudinary images through Multer
      images.forEach((image) => {
        body.append('images', image);
      });

      const res = await fetch(`${API_BASE}/landlord/properties`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body,
      });

      const result = await res.json();

      if (!res.ok || !result.success) {
        throw new Error(
          result.message || 'Failed to create property.',
        );
      }

      resetForm();

      showToast?.(
        'Property created successfully!',
        'success',
      );

      onSuccess?.();
      onClose();

    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Something went wrong.';

      setError(message);
      showToast?.(message, 'error');

    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    if (loading) return;
    onClose();
  };

  const inputClass =
    'w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2.5 text-sm text-black dark:text-slate-100 outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-600 transition';

  const labelClass =
    'block text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400 mb-1.5';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
      onClick={handleClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-property-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 text-black dark:text-slate-100 shadow-xl"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4 mb-6">
          <div>
            <h2
              id="add-property-modal-title"
              className="text-xl sm:text-2xl font-extrabold text-black dark:text-white"
            >
              Create New{' '}
              <span className="text-blue-700 dark:text-blue-400">
                Property
              </span>
            </h2>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-0.5">
              Add apartment specs, utility charges, and photos.
            </p>
          </div>

          <button
            type="button"
            onClick={handleClose}
            disabled={loading}
            aria-label="Close modal"
            className="rounded-xl bg-slate-100 dark:bg-slate-800 p-2.5 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition disabled:opacity-50"
          >
            <FaTimes className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Error */}
          {error && (
            <div className="rounded-xl border border-red-200 dark:border-red-900/60 bg-red-50 dark:bg-red-950/30 p-3.5 text-xs sm:text-sm font-medium text-red-700 dark:text-red-400">
              {error}
            </div>
          )}

          {/* Basic Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-blue-700 dark:text-blue-400 font-bold text-sm">
              <FaHome className="w-4 h-4" />
              <span>Basic Information</span>
            </div>

            <div>
              <label className={labelClass}>
                Property Title *
              </label>

              <input
                name="title"
                required
                value={formData.title}
                onChange={handleChange}
                placeholder="Modern Luxury Family Apartment"
                className={inputClass}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>
                  Monthly Rent (BDT) *
                </label>

                <input
                  name="pricePerMonth"
                  type="number"
                  min="1"
                  required
                  value={formData.pricePerMonth}
                  onChange={handleChange}
                  placeholder="25000"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>
                  Category *
                </label>

                <div className="relative">
                  <select
                    name="categoryId"
                    required
                    value={formData.categoryId}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    <option value="">
                      {fetchingCategories
                        ? 'Loading categories...'
                        : 'Select Category'}
                    </option>

                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>

                  <div className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                    {fetchingCategories ? (
                      <FaSpinner className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <FaChevronDown className="w-3.5 h-3.5" />
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div>
              <label className={labelClass}>
                Location / Address *
              </label>

              <input
                name="location"
                required
                value={formData.location}
                onChange={handleChange}
                placeholder="Gulshan, Dhaka"
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>
                Description *
              </label>

              <textarea
                name="description"
                required
                rows={3}
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe your property..."
                className={inputClass}
              />
            </div>
          </div>

          {/* Property Images */}
          <div className="space-y-3 pt-4 border-t border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-blue-700 dark:text-blue-400 font-bold text-sm">
                <FaCloudUploadAlt className="w-4 h-4" />
                <span>Property Images *</span>
              </div>

              <span className="text-xs font-semibold text-slate-500">
                {images.length}/{MAX_IMAGES} selected
              </span>
            </div>

            <label
              className={`block rounded-xl border-2 border-dashed p-5 text-center transition ${
                images.length >= MAX_IMAGES
                  ? 'cursor-not-allowed opacity-50 border-slate-300'
                  : 'cursor-pointer border-slate-300 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/50 hover:border-blue-600'
              }`}
            >
              <FaCloudUploadAlt className="mx-auto mb-2 h-7 w-7 text-blue-700 dark:text-blue-400" />

              <p className="text-sm font-semibold text-black dark:text-white">
                Click to upload property images
              </p>

              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                JPG, PNG, WEBP · Maximum 5MB each
              </p>

              <p className="text-xs text-slate-500 mt-1">
                You can upload up to 10 images
              </p>

              <input
                type="file"
                accept=".jpg,.jpeg,.png,.webp"
                multiple
                disabled={images.length >= MAX_IMAGES || loading}
                onChange={handleImageChange}
                className="hidden"
              />
            </label>

            {/* Image Preview */}
            {imagePreviews.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {imagePreviews.map((src, index) => (
                  <div
                    key={`${src}-${index}`}
                    className="relative aspect-square rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700"
                  >
                    <img
                      src={src}
                      alt={`Property preview ${index + 1}`}
                      className="h-full w-full object-cover"
                    />

                    <span className="absolute bottom-2 left-2 rounded-lg bg-black/70 px-2 py-1 text-xs text-white">
                      Image {index + 1}
                    </span>

                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      disabled={loading}
                      aria-label={`Remove image ${index + 1}`}
                      className="absolute top-2 right-2 rounded-xl bg-black/75 p-1.5 text-white hover:bg-red-600 transition disabled:opacity-50"
                    >
                      <FaTimes className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Apartment Specs */}
          <div className="space-y-3 pt-4 border-t border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2 text-blue-700 dark:text-blue-400 font-bold text-sm">
              <FaBuilding className="w-4 h-4" />
              <span>Apartment Details</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {[
                {
                  name: 'sqft',
                  label: 'Area (Sqft)',
                  type: 'number',
                  placeholder: '1200',
                },
                {
                  name: 'beds',
                  label: 'Beds',
                  type: 'number',
                  placeholder: '3',
                },
                {
                  name: 'baths',
                  label: 'Baths',
                  type: 'number',
                  placeholder: '2',
                },
                {
                  name: 'balconies',
                  label: 'Balconies',
                  type: 'number',
                  placeholder: '2',
                },
                {
                  name: 'drawingRooms',
                  label: 'Drawing Rooms',
                  type: 'number',
                  placeholder: '1',
                },
                {
                  name: 'floorNumber',
                  label: 'Floor No.',
                  type: 'text',
                  placeholder: '5th',
                },
                {
                  name: 'totalFloors',
                  label: 'Total Floors',
                  type: 'number',
                  placeholder: '10',
                },
              ].map((field) => (
                <div key={field.name}>
                  <label className={labelClass}>
                    {field.label}
                  </label>

                  <input
                    name={field.name}
                    type={field.type}
                    min={field.type === 'number' ? '0' : undefined}
                    value={
                      formData[
                        field.name as keyof FormDataState
                      ] as string
                    }
                    onChange={handleChange}
                    placeholder={field.placeholder}
                    className={inputClass}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Utilities & Facilities */}
          <div className="space-y-3 pt-4 border-t border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2 text-blue-700 dark:text-blue-400 font-bold text-sm">
              <FaWallet className="w-4 h-4" />
              <span>Charges, Bills &amp; Facilities</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className={labelClass}>
                  Service Charge (BDT)
                </label>

                <input
                  type="number"
                  min="0"
                  name="serviceCharge"
                  value={formData.serviceCharge}
                  onChange={handleChange}
                  placeholder="2000"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>
                  <FaBolt className="inline mr-1 text-blue-600" />
                  Electricity Bill
                </label>

                <input
                  name="electricityBillInfo"
                  value={formData.electricityBillInfo}
                  onChange={handleChange}
                  placeholder="Prepaid / Tenant pays"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>
                  <FaTint className="inline mr-1 text-blue-600" />
                  Water Bill
                </label>

                <input
                  name="waterBillInfo"
                  value={formData.waterBillInfo}
                  onChange={handleChange}
                  placeholder="Included in service charge"
                  className={inputClass}
                />
              </div>
            </div>

            {/* Facilities */}
            <div className="flex flex-wrap gap-5 pt-1">
              {[
                {
                  name: 'hasLift',
                  label: 'Lift Available',
                  icon: FaCheckCircle,
                },
                {
                  name: 'hasParking',
                  label: 'Parking Available',
                  icon: FaCar,
                },
                {
                  name: 'isAvailable',
                  label: 'Available Immediately',
                  icon: FaCheckCircle,
                },
              ].map((item) => (
                <label
                  key={item.name}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-black dark:text-slate-200 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    name={item.name}
                    checked={Boolean(
                      formData[
                        item.name as keyof FormDataState
                      ],
                    )}
                    onChange={handleChange}
                    className="h-4 w-4 rounded accent-blue-600"
                  />

                  <span>{item.label}</span>
                </label>
              ))}
            </div>

            {/* Amenities */}
            <div>
              <label className={labelClass}>
                Amenities (Comma Separated)
              </label>

              <input
                name="amenities"
                value={formData.amenities}
                onChange={handleChange}
                placeholder="WiFi, AC, Generator, Security"
                className={inputClass}
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
            <button
              type="button"
              onClick={handleClose}
              disabled={loading}
              className="rounded-xl bg-slate-100 dark:bg-slate-800 px-5 py-2.5 text-xs sm:text-sm font-semibold text-black dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading || fetchingCategories}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-700 px-6 py-2.5 text-xs sm:text-sm font-bold text-white transition disabled:opacity-50"
            >
              {loading && (
                <FaSpinner className="w-3.5 h-3.5 animate-spin" />
              )}

              <span>
                {loading
                  ? 'Uploading & Publishing...'
                  : 'Publish Property'}
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
