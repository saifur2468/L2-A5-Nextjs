'use client';

import React, { useState, useEffect, useCallback } from 'react';
import {
  FaBuilding,
  FaFileAlt,
  FaDollarSign,
  FaPlus,
  FaChartLine,
} from 'react-icons/fa';
import { Property, RentalRequest } from './types';
import Toast from '../../components/Toast';
import AddPropertyModal from '../../components/AddPropertyModal';

interface Category {
  id: string;
  name: string;
}

const API_BASE = 'https://prisma-project-tau-dun.vercel.app/api';

export default function LandlordOverview() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [requests, setRequests] = useState<RentalRequest[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [toast, setToast] = useState<{
    message: string;
    type: 'success' | 'error';
  } | null>(null);

  const showToast = useCallback(
    (message: string, type: 'success' | 'error' = 'success') => {
      setToast({ message, type });
      setTimeout(() => setToast(null), 3500);
    },
    [],
  );

  const fetchLandlordData = useCallback(async () => {
    try {
      const token = localStorage.getItem('token');
      const headers = { Authorization: `Bearer ${token}` };

      const [propRes, reqRes, catRes] = await Promise.all([
        fetch(`${API_BASE}/landlord/properties`, { headers }),
        fetch(`${API_BASE}/landlord/requests`, { headers }),
        fetch(`${API_BASE}/categories`),
      ]);

      const propResult = await propRes.json();
      if (propResult.success) {
        const data = Array.isArray(propResult.data)
          ? propResult.data
          : [propResult.data];
        setProperties(data.filter(Boolean));
      }

      const reqResult = await reqRes.json();
      if (reqResult.success) {
        setRequests(reqResult.data || []);
      }

      const catResult = await catRes.json();
      if (catResult.success) {
        setCategories(catResult.data || []);
      }
    } catch (err) {
      console.error('Failed to fetch landlord dashboard data', err);
    }
  }, []);

  useEffect(() => {
    fetchLandlordData();
  }, [fetchLandlordData]);

  const totalEarnings = properties.reduce(
    (acc, curr) => acc + (curr.isAvailable ? 0 : curr.pricePerMonth),
    0,
  );
  const activeRequestsCount = requests.filter(
    (r) => r.status === 'PENDING',
  ).length;
  const approvedCount = requests.filter(
    (r) => r.status === 'APPROVED',
  ).length;
  const rejectedCount = requests.filter(
    (r) => r.status === 'REJECTED',
  ).length;

  return (
    <div className="bg-white dark:bg-slate-950 text-black dark:text-slate-100 space-y-8 transition-colors duration-300">
      {toast && <Toast message={toast.message} type={toast.type} />}

      {/* Top Banner Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs transition-colors">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-black dark:text-white">
            Landlord <span className="text-blue-700 dark:text-blue-400">Overview</span>
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Monitor your property performance, earnings, and tenant requests.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-700 px-4 py-2.5 text-sm font-bold text-white shadow-xs transition cursor-pointer"
        >
          <FaPlus className="w-3.5 h-3.5" />
          <span>Add Property</span>
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        {/* Total Properties */}
        <div className="rounded-xl bg-white dark:bg-slate-900 p-6 shadow-xs border border-slate-200 dark:border-slate-800 flex items-center justify-between transition-colors">
          <div>
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">
              Total Properties
            </p>
            <p className="text-3xl font-extrabold text-black dark:text-white mt-2">
              {properties.length}
            </p>
            <p className="text-xs text-blue-700 dark:text-blue-400 font-semibold mt-1 flex items-center gap-1.5">
              <FaChartLine className="w-3.5 h-3.5" />
              <span>Active listings</span>
            </p>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400">
            <FaBuilding className="w-5 h-5" />
          </div>
        </div>

        {/* Active Requests */}
        <div className="rounded-xl bg-white dark:bg-slate-900 p-6 shadow-xs border border-slate-200 dark:border-slate-800 flex items-center justify-between transition-colors">
          <div>
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">
              Active Requests
            </p>
            <p className="text-3xl font-extrabold text-blue-700 dark:text-blue-400 mt-2">
              {activeRequestsCount}
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400 font-medium mt-1">
              Requires your attention
            </p>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400">
            <FaFileAlt className="w-5 h-5" />
          </div>
        </div>

        {/* Estimated Earnings */}
        <div className="rounded-xl bg-white dark:bg-slate-900 p-6 shadow-xs border border-slate-200 dark:border-slate-800 flex items-center justify-between transition-colors">
          <div>
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">
              Estimated Earnings
            </p>
            <p className="text-3xl font-extrabold text-blue-700 dark:text-blue-400 mt-2">
              ৳{totalEarnings.toLocaleString()}
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400 font-medium mt-1">
              Monthly recurring revenue
            </p>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400">
            <FaDollarSign className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Analytics & Breakdown Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Earnings Trend Visual Representation */}
        <div className="lg:col-span-2 rounded-xl bg-white dark:bg-slate-900 p-6 shadow-xs border border-slate-200 dark:border-slate-800 space-y-4 transition-colors">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="font-bold text-black dark:text-white text-lg">
                Revenue Growth
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Monthly estimated rental generation
              </p>
            </div>
            <span className="text-xs font-bold bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400 px-3 py-1 rounded-xl">
              2026 Analytics
            </span>
          </div>
          <div className="h-64 flex items-end justify-between gap-4 pt-8 px-4 bg-slate-50/60 dark:bg-slate-800/40 rounded-xl border border-dashed border-slate-200 dark:border-slate-700">
            {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'].map((month, idx) => (
              <div
                key={month}
                className="flex-1 flex flex-col items-center gap-2 h-full justify-end"
              >
                <div
                  className="w-full bg-blue-600/85 dark:bg-blue-500/85 rounded-xl transition-all hover:bg-blue-700 dark:hover:bg-blue-400"
                  style={{ height: `${Math.max(20, (idx + 1) * 15)}%` }}
                />
                <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                  {month}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Request Status Breakdown */}
        <div className="rounded-xl bg-white dark:bg-slate-900 p-6 shadow-xs border border-slate-200 dark:border-slate-800 space-y-4 transition-colors">
          <div>
            <h3 className="font-bold text-black dark:text-white text-lg">
              Request Status
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Overview of tenant application states
            </p>
          </div>
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between p-3 rounded-xl bg-blue-50/50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
              <span className="text-xs font-semibold text-black dark:text-slate-200">
                Pending
              </span>
              <span className="text-sm font-extrabold text-blue-700 dark:text-blue-400">
                {activeRequestsCount}
              </span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl bg-blue-50/50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
              <span className="text-xs font-semibold text-black dark:text-slate-200">
                Approved
              </span>
              <span className="text-sm font-extrabold text-blue-700 dark:text-blue-400">
                {approvedCount}
              </span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl bg-blue-50/50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
              <span className="text-xs font-semibold text-black dark:text-slate-200">
                Rejected
              </span>
              <span className="text-sm font-extrabold text-black dark:text-white">
                {rejectedCount}
              </span>
            </div>
          </div>
        </div>
      </div>

      {showAddModal && (
        <AddPropertyModal
          isOpen={showAddModal}
          categories={categories}
          onClose={() => setShowAddModal(false)}
          onSuccess={fetchLandlordData}
          showToast={showToast}
        />
      )}
    </div>
  );
}