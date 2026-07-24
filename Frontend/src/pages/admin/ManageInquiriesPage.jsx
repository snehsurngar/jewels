import React, { useState, useEffect } from 'react';
import { inquiryService } from '../../services/inquiryService';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import Pagination from '../../components/common/Pagination';
import { toast } from 'react-toastify';
import { HiTrash, HiCheckCircle } from 'react-icons/hi';
import { FaWhatsapp, FaPhone } from 'react-icons/fa';

const ManageInquiriesPage = () => {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({ currentPage: 1, totalPages: 1 });
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState('');

  useEffect(() => {
    fetchInquiries();
  }, [page, statusFilter]);

  const fetchInquiries = async () => {
    setLoading(true);
    try {
      const res = await inquiryService.getInquiries({ page, limit: 15, status: statusFilter });
      setInquiries(res.data?.data?.inquiries || []);
      setPagination(res.data?.data?.pagination || { currentPage: 1, totalPages: 1 });
    } catch (error) {
      toast.error('Failed to load inquiries.');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await inquiryService.updateStatus(id, status);
      toast.success(`Status updated to ${status}`);
      fetchInquiries();
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this inquiry?')) return;
    try {
      await inquiryService.deleteInquiry(id);
      toast.success('Inquiry deleted.');
      fetchInquiries();
    } catch (error) {
      toast.error('Delete failed');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-serif font-bold text-gray-900">Manage Customer Inquiries</h1>
          <p className="text-xs text-gray-500">Track and respond to product inquiry leads.</p>
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-md text-xs bg-white focus:ring-1 focus:ring-amber-600 outline-hidden"
        >
          <option value="">All Statuses</option>
          <option value="new">New Only</option>
          <option value="read">Read</option>
          <option value="responded">Responded</option>
          <option value="closed">Closed</option>
        </select>
      </div>

      {loading ? (
        <LoadingSpinner fullPage={false} />
      ) : inquiries.length > 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-gray-200 uppercase font-semibold text-gray-600">
                <tr>
                  <th className="p-4">Customer Name</th>
                  <th className="p-4">Phone</th>
                  <th className="p-4">Instagram</th>
                  <th className="p-4">Item Name</th>
                  <th className="p-4">Message</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 font-sans">
                {inquiries.map((item) => (
                  <tr key={item._id} className="hover:bg-slate-50/80">
                    <td className="p-4 font-semibold text-gray-900">{item.customerName}</td>
                    <td className="p-4 flex items-center gap-1.5 font-mono">
                      <a href={`tel:${item.phone}`} className="text-amber-800 hover:underline">
                        {item.phone}
                      </a>
                    </td>
                    <td className="p-4 text-gray-500">{item.instagramId || '—'}</td>
                    <td className="p-4 font-medium text-amber-950">{item.productName}</td>
                    <td className="p-4 max-w-xs truncate text-gray-600">{item.message}</td>
                    <td className="p-4">
                      <select
                        value={item.status}
                        onChange={(e) => handleStatusChange(item._id, e.target.value)}
                        className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full border border-gray-200 outline-hidden ${
                          item.status === 'new'
                            ? 'bg-amber-100 text-amber-900 border-amber-300'
                            : item.status === 'responded'
                            ? 'bg-emerald-100 text-emerald-900'
                            : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        <option value="new">NEW</option>
                        <option value="read">READ</option>
                        <option value="responded">RESPONDED</option>
                        <option value="closed">CLOSED</option>
                      </select>
                    </td>
                    <td className="p-4 text-right space-x-2">
                      <a
                        href={`https://wa.me/${item.phone.replace(/[^0-9]/g, '')}?text=Hi%20${encodeURIComponent(item.customerName)},%20thank%20you%20for%20your%20inquiry%20regarding%20${encodeURIComponent(item.productName)}.`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-block p-1.5 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 rounded-md transition"
                        title="WhatsApp Customer"
                      >
                        <FaWhatsapp className="w-4 h-4" />
                      </a>
                      <button
                        onClick={() => handleDelete(item._id)}
                        className="p-1.5 bg-red-50 text-red-600 hover:bg-red-100 rounded-md transition"
                        title="Delete"
                      >
                        <HiTrash className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <Pagination
            currentPage={pagination.currentPage}
            totalPages={pagination.totalPages}
            onPageChange={(p) => setPage(p)}
          />
        </div>
      ) : (
        <div className="text-center py-12 bg-white rounded-xl border border-gray-200 text-gray-500 text-sm">
          No inquiries found.
        </div>
      )}
    </div>
  );
};

export default ManageInquiriesPage;
