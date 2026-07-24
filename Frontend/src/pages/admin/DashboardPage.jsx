import React, { useState, useEffect } from 'react';
import { dashboardService } from '../../services/dashboardService';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { useAuth } from '../../context/AuthContext';
import TwoFactorSetup from '../../components/admin/TwoFactorSetup';
import { Link } from 'react-router-dom';
import {
  HiOutlineShoppingBag,
  HiOutlineInbox,
  HiOutlineStar,
  HiOutlineShieldExclamation,
} from 'react-icons/hi2';

const DashboardPage = () => {
  const { admin } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [show2FASetup, setShow2FASetup] = useState(false);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await dashboardService.getStats();
        setData(res.data?.data);
      } catch (error) {
        console.error('Error fetching dashboard stats:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <LoadingSpinner fullPage={false} />;

  const stats = data?.stats || {};

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-serif font-bold text-gray-900">Dashboard Overview</h1>
        <p className="text-xs text-gray-500">Welcome to your secure jewellery management portal.</p>
      </div>

      {/* 2FA Security Warning Banner */}
      {!admin?.twoFactorEnabled && (
        <div className="bg-amber-50 border border-amber-300 rounded-xl p-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h4 className="text-sm font-semibold text-amber-950 flex items-center gap-2">
              ⚠️ Two-Factor Authentication (2FA) is Disabled
            </h4>
            <p className="text-xs text-amber-900/80 mt-1 leading-relaxed max-w-2xl font-sans">
              To secure your admin panel against unauthorized access, please enable 2FA using Google Authenticator or Microsoft Authenticator.
            </p>
          </div>
          <button
            onClick={() => setShow2FASetup(!show2FASetup)}
            className="px-4 py-2 bg-amber-900 hover:bg-amber-800 text-amber-100 text-xs font-bold uppercase tracking-wider rounded-md transition shadow-xs whitespace-nowrap"
          >
            {show2FASetup ? 'Close Setup' : 'Enable 2FA Now'}
          </button>
        </div>
      )}

      {/* Show 2FA Setup Panel */}
      {show2FASetup && !admin?.twoFactorEnabled && (
        <div className="flex justify-center">
          <TwoFactorSetup onSuccess={() => setTimeout(() => setShow2FASetup(false), 2000)} />
        </div>
      )}

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center text-2xl">
            <HiOutlineShoppingBag />
          </div>
          <div>
            <span className="text-2xl font-bold font-serif text-gray-900">{stats.totalProducts || 0}</span>
            <span className="block text-xs text-gray-500 font-sans">Total Products</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center text-2xl">
            <HiOutlineInbox />
          </div>
          <div>
            <span className="text-2xl font-bold font-serif text-gray-900">{stats.newInquiries || 0}</span>
            <span className="block text-xs text-gray-500 font-sans">New Pending Inquiries</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center text-2xl">
            <HiOutlineStar />
          </div>
          <div>
            <span className="text-2xl font-bold font-serif text-gray-900">{stats.totalTestimonials || 0}</span>
            <span className="block text-xs text-gray-500 font-sans">Total Testimonials</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center text-2xl">
            <HiOutlineShieldExclamation />
          </div>
          <div>
            <span className="text-2xl font-bold font-serif text-gray-900">
              {admin?.twoFactorEnabled ? 'Secure 2FA' : 'Standard'}
            </span>
            <span className="block text-xs text-gray-500 font-sans">Security Status</span>
          </div>
        </div>
      </div>

      {/* Recent Inquiries */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-xs p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-serif font-semibold text-gray-900">Recent Inquiries</h3>
          <Link
            to="/secure-admin-portal-2026/inquiries"
            className="text-xs text-amber-700 font-semibold hover:underline"
          >
            View All →
          </Link>
        </div>

        {data?.recentInquiries?.length > 0 ? (
          <div className="divide-y divide-gray-100">
            {data.recentInquiries.map((inquiry) => (
              <div key={inquiry._id} className="py-3 flex justify-between items-center text-sm">
                <div>
                  <span className="font-semibold text-gray-900">{inquiry.customerName}</span>
                  <span className="text-xs text-gray-500 block font-sans">Item: {inquiry.productName}</span>
                </div>
                <span
                  className={`text-[10px] px-2.5 py-0.5 rounded-full uppercase font-bold tracking-wider ${
                    inquiry.status === 'new'
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  {inquiry.status}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-gray-500">No inquiries yet.</p>
        )}
      </div>
    </div>
  );
};

export default DashboardPage;
