import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productService } from '../../services/productService';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import Pagination from '../../components/common/Pagination';
import { toast } from 'react-toastify';
import { HiPlus, HiPencil, HiTrash, HiSearch } from 'react-icons/hi';

const ManageProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({ currentPage: 1, totalPages: 1 });
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchProducts();
  }, [page, search]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await productService.getProducts({ page, limit: 10, search });
      setProducts(res.data?.data?.products || []);
      setPagination(res.data?.data?.pagination || { currentPage: 1, totalPages: 1 });
    } catch (error) {
      toast.error('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Are you sure you want to delete "${name}"?`)) return;

    try {
      await productService.deleteProduct(id);
      toast.success('Product deleted successfully');
      fetchProducts();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Delete failed');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-serif font-bold text-gray-900">Manage Products</h1>
          <p className="text-xs text-gray-500">Add, edit, or remove jewellery items from catalogue.</p>
        </div>
        <Link
          to="/secure-admin-portal-2026/products/add"
          className="flex items-center gap-2 px-4 py-2.5 bg-amber-900 hover:bg-amber-800 text-amber-100 text-xs font-bold uppercase tracking-widest rounded-md shadow-sm transition"
        >
          <HiPlus className="w-4 h-4" /> Add Product
        </Link>
      </div>

      {/* Search */}
      <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs flex items-center">
        <div className="relative w-full max-w-md">
          <input
            type="text"
            placeholder="Search by product name or code..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md text-sm outline-hidden focus:ring-1 focus:ring-amber-600"
          />
          <HiSearch className="absolute left-3 top-2.5 text-gray-400 w-5 h-5" />
        </div>
      </div>

      {/* Table */}
      {loading ? (
        <LoadingSpinner fullPage={false} />
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-gray-200 uppercase font-semibold text-gray-600">
                <tr>
                  <th className="p-4">Image</th>
                  <th className="p-4">Product Name</th>
                  <th className="p-4">Code</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Material</th>
                  <th className="p-4">Price</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 font-sans">
                {products.map((item) => (
                  <tr key={item._id} className="hover:bg-slate-50/80">
                    <td className="p-4">
                      <img
                        src={item.images?.[0]?.url || 'https://via.placeholder.com/50'}
                        alt=""
                        className="w-12 h-12 object-cover rounded-md border border-gray-200"
                      />
                    </td>
                    <td className="p-4 font-semibold text-gray-900">{item.name}</td>
                    <td className="p-4 font-mono text-gray-600">{item.productCode}</td>
                    <td className="p-4">{item.category}</td>
                    <td className="p-4">{item.material}</td>
                    <td className="p-4 font-serif font-bold text-amber-900">
                      ₹{Number(item.price).toLocaleString('en-IN')}
                    </td>
                    <td className="p-4">
                      <span className="px-2 py-0.5 rounded-full text-[10px] uppercase font-bold bg-emerald-100 text-emerald-800">
                        {item.stockStatus}
                      </span>
                    </td>
                    <td className="p-4 text-right space-x-2">
                      <Link
                        to={`/secure-admin-portal-2026/products/edit/${item._id}`}
                        className="inline-block p-1.5 bg-slate-100 hover:bg-amber-100 text-slate-700 hover:text-amber-900 rounded-md transition"
                        title="Edit"
                      >
                        <HiPencil className="w-4 h-4" />
                      </Link>
                      <button
                        onClick={() => handleDelete(item._id, item.name)}
                        className="p-1.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-md transition"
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
      )}
    </div>
  );
};

export default ManageProductsPage;
