import React, { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  HiOutlineSquares2X2,
  HiOutlineShoppingBag,
  HiOutlineInbox,
  HiOutlineStar,
  HiOutlineClipboardDocumentList,
  HiOutlineArrowRightOnRectangle,
  HiBars3,
} from 'react-icons/hi2';

const AdminLayout = () => {
  const { logout, admin } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/secure-admin-portal-2026');
  };

  const navItems = [
    { name: 'Dashboard', path: '/secure-admin-portal-2026/dashboard', icon: HiOutlineSquares2X2 },
    { name: 'Products', path: '/secure-admin-portal-2026/products', icon: HiOutlineShoppingBag },
    { name: 'Inquiries', path: '/secure-admin-portal-2026/inquiries', icon: HiOutlineInbox },
    { name: 'Testimonials', path: '/secure-admin-portal-2026/testimonials', icon: HiOutlineStar },
    { name: 'Audit Logs', path: '/secure-admin-portal-2026/audit-logs', icon: HiOutlineClipboardDocumentList },
  ];

  return (
    <div className="min-h-screen bg-slate-100 flex">
      {/* Mobile backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-amber-950 text-amber-100 flex flex-col justify-between transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div>
          {/* Logo Header */}
          <div className="h-16 px-6 bg-amber-900/60 border-b border-amber-900 flex items-center justify-between">
            <Link to="/secure-admin-portal-2026/dashboard" className="flex flex-col">
              <span className="text-xl font-serif font-bold tracking-widest text-amber-300">
                JEWELS ADMIN
              </span>
              <span className="text-[9px] uppercase tracking-widest text-amber-400/70">
                Secure Management
              </span>
            </Link>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-md transition ${
                    isActive
                      ? 'bg-amber-800 text-white font-semibold shadow-xs'
                      : 'text-amber-200/80 hover:bg-amber-900/50 hover:text-white'
                  }`}
                >
                  <Icon className="w-5 h-5 text-amber-400" />
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Footer info & Logout */}
        <div className="p-4 border-t border-amber-900/60 space-y-3">
          <div className="px-2 text-xs text-amber-300/70 truncate">
            Logged in as: <span className="text-amber-100 font-semibold">{admin?.email}</span>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-red-900/80 hover:bg-red-800 text-white text-xs font-semibold uppercase tracking-wider rounded-md transition"
          >
            <HiOutlineArrowRightOnRectangle className="w-4 h-4" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-gray-200 px-6 flex items-center justify-between sticky top-0 z-30 shadow-xs">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 text-gray-600 hover:text-gray-900"
          >
            <HiBars3 className="w-6 h-6" />
          </button>

          <div className="text-sm font-medium text-gray-600 font-sans">
            Admin Management Portal
          </div>

          <div className="flex items-center space-x-3">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
              Session Active
            </span>
          </div>
        </header>

        {/* Dynamic Page Outlet */}
        <main className="p-6 md:p-8 flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
