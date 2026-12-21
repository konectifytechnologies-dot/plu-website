
import useQueryParams from '@/hooks/useSearchParams';
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';
import {
  Users,
  Search,
  ShoppingBag,
  CreditCard,
  Mail,
  Phone,
  ChevronLeft,
  ChevronRight,
  AlertCircle,
  UserCheck,
} from 'lucide-react';



export default function ShopCustomers() {
  const {params} = useQueryParams()
  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');

  // Fetch paginated shop customers
  const { data: paginationData, isLoading, isError } = useQuery({
    queryKey: ['SHOP_CUSTOMERS', { id:params?.siteid, page }],
    queryFn: async () => {
      const {data} = await axios.get(`/api/v2/shop/customers/${params?.siteid}?page=${page}`)
      return data;
    },
  });

  const customers = paginationData?.data || [];

  // Client-side filtering for current loaded page
  const filteredCustomers = customers.filter(
    (customer) =>
      customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (customer.phone_number && customer.phone_number.includes(searchTerm))
  );

  if (isLoading) {
    return (
      <div className="p-12 text-center space-y-3">
        <div className="w-8 h-8 border-2 border-slate-900 border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-xs font-medium text-slate-500">Loading customer roster...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-6 bg-red-50 border border-red-200 rounded-xl text-center text-red-600 text-xs font-semibold flex items-center justify-center gap-2">
        <AlertCircle className="w-4 h-4" />
        Failed to load shop customers. Please try refreshing.
      </div>
    );
  }

  return (
    <div className="space-y-6 p-4 sm:p-6 font-sans text-slate-900">
      {/* Header & Stats Summary */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight flex items-center gap-2">
            <Users className="w-6 h-6 text-slate-700" />
            Shop Customers
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Overview of clients who have placed orders with your store.
          </p>
        </div>

        <div className="bg-slate-100 border border-slate-200 px-4 py-2 rounded-xl flex items-center gap-3 self-start md:self-auto">
          <UserCheck className="w-5 h-5 text-slate-600" />
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              Total Buyers
            </p>
            <p className="text-sm font-extrabold text-slate-800">
              {paginationData?.total || 0} Unique Clients
            </p>
          </div>
        </div>
      </div>

      {/* Search Input */}
      <div className="relative w-full sm:w-80">
        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
        <input
          type="text"
          placeholder="Search by name, email, phone..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-white border border-slate-200 rounded-md pl-9 pr-3 py-2 text-xs font-medium focus:outline-none focus:ring-1 focus:ring-slate-900 shadow-sm"
        />
      </div>

      {/* Customer Grid */}
      {filteredCustomers.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center space-y-3">
          <Users className="w-10 h-10 text-slate-300 mx-auto" />
          <p className="text-sm font-bold text-slate-700">No customers found</p>
          <p className="text-xs text-slate-400">
            There are no customer records matching your current filter.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCustomers.map((customer) => (
            <div
              key={customer.id}
              className="bg-white rounded-2xl border border-slate-200 hover:border-slate-300 p-5 space-y-4 shadow-sm transition flex flex-col justify-between"
            >
              {/* Customer Profile Header */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center font-bold text-slate-700 text-sm">
                    {customer.name?.charAt(0).toUpperCase() || 'C'}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 line-clamp-1">
                      {customer.name}
                    </h3>
                  </div>
                </div>
              </div>

              {/* Contact Details */}
              <div className="space-y-1.5 text-xs text-slate-600 font-medium border-t border-slate-100 pt-3">
                <div className="flex items-center gap-2 truncate">
                  <Mail className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                  <span className="truncate">{customer.email}</span>
                </div>
                {customer.phone_number && (
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                    <a href={`tel:${customer.number}`} className="hover:underline">
                      {customer.number}
                    </a>
                  </div>
                )}
              </div>

              {/* Order Aggregates Footer */}
              <div className="grid grid-cols-2 gap-2 bg-slate-50 border border-slate-100 p-3 rounded-xl text-center">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center justify-center gap-1">
                    <ShoppingBag className="w-3 h-3 text-slate-400" />
                    Orders
                  </span>
                  <p className="text-sm font-extrabold text-slate-900 mt-0.5">
                    {customer.total_orders}
                  </p>
                </div>
                <div className="border-l border-slate-200 pl-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center justify-center gap-1">
                    <CreditCard className="w-3 h-3 text-slate-400" />
                    Total Spent
                  </span>
                  <p className="text-sm font-extrabold text-slate-900 mt-0.5">
                    KES {Number(customer.total || 0).toLocaleString()}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pagination Controls */}
      {paginationData && paginationData.last_page > 1 && (
        <div className="flex items-center justify-between border-t border-slate-200 pt-4 text-xs font-semibold text-slate-600">
          <span>
            Page {paginationData.current_page} of {paginationData.last_page}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={page === 1}
              onClick={() => setPage((p) => Math.max(p - 1, 1))}
              className="px-3 py-1.5 border border-slate-200 rounded-lg hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1"
            >
              <ChevronLeft className="w-4 h-4" /> Previous
            </button>
            <button
              type="button"
              disabled={page === paginationData.last_page}
              onClick={() => setPage((p) => Math.min(p + 1, paginationData.last_page))}
              className="px-3 py-1.5 border border-slate-200 rounded-lg hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1"
            >
              Next <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}