import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';
import {
  CreditCard,
  Search,
  DollarSign,
  User,
  Mail,
  Phone,
  Calendar,
  ChevronLeft,
  ChevronRight,
  AlertCircle,
  Receipt,
  CheckCircle2,
} from 'lucide-react';
import useQueryParams from '@/hooks/useSearchParams';

export default function ShopPaymentsView() {
  const {params} = useQueryParams()
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  // Debounce search input to avoid spamming the backend
  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);

    const timeoutId = setTimeout(() => {
      setDebouncedSearch(value);
      setPage(1); // Reset to page 1 on new search
    }, 400);

    return () => clearTimeout(timeoutId);
  };

  // Fetch payments and aggregated totals from Laravel API
  const { data, isLoading, isError } = useQuery({
    queryKey: ['SHOP_PAYMENTS', { id:params?.siteid, page, query: debouncedSearch }],
    queryFn: async () => {
      const { data } = await axios.get(`/api/v2/shop/payments/${params?.siteid}`, {
        params: {
          page,
          per_page: 10,
          query: debouncedSearch,
        },
      });
      return data;
    },

  });

  const totalReceived = data?.totals || 0;
  const pagination = data?.payments;
  const payments = pagination?.data || [];

  

  if (isError) {
    return (
      <div className="p-6 bg-red-50 border border-red-200 rounded-xl text-center text-red-600 text-xs font-semibold flex items-center justify-center gap-2">
        <AlertCircle className="w-4 h-4" />
        Failed to load payment records. Please refresh the page.
      </div>
    );
  }

  return (
    <div className="space-y-6  p-4 sm:p-6 font-sans text-slate-900">
      {/* Header & Stats Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight flex items-center gap-2">
            <CreditCard className="w-6 h-6 text-slate-700" />
            Shop Payments
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Track customer transactions and overall revenue receipts.
          </p>
        </div>

        {/* Total Received Summary Card */}
        <div className="bg-emerald-50 border border-emerald-200 px-5 py-3 rounded-2xl flex items-center gap-4 shadow-sm">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-700">
            <DollarSign className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider">
              Total Revenue Received
            </p>
            <p className="text-lg font-black text-emerald-950">
              KES {Number(totalReceived).toLocaleString(undefined, { minimumFractionDigits: 2 })}
            </p>
          </div>
        </div>
      </div>

      {/* Search Controls */}
      <div className="flex items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search reference, customer name, phone..."
            value={searchQuery}
            onChange={handleSearchChange}
            className="w-full bg-white border border-slate-200 rounded-md pl-9 pr-3 py-2 text-xs font-medium focus:outline-none focus:ring-1 focus:ring-slate-900 shadow-sm"
          />
        </div>
        <p className="text-xs font-semibold text-slate-500 hidden sm:block">
          Showing {pagination?.total || 0} Total Transactions
        </p>
      </div>
      {isLoading && <div className="p-12 text-center space-y-3">
        <div className="w-8 h-8 border-2 border-slate-900 border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-xs font-medium text-slate-500">Loading payment ledger...</p>
      </div>}
      {/* Payments Table / Desktop & Mobile Card Fallback */}
      {data && (
            <div>
            {payments.length === 0 ? (
                <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center space-y-3">
                <Receipt className="w-10 h-10 text-slate-300 mx-auto" />
                <p className="text-sm font-bold text-slate-700">No payment records found</p>
                <p className="text-xs text-slate-400">
                    There are no transactions matching your current search criteria.
                </p>
                </div>
            ) : (
                <div className="bg-white border border-slate-200 rounded-md shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                        <tr>
                        <th className="py-3.5 px-4">Transaction Ref</th>
                        <th className="py-3.5 px-4">Customer</th>
                        <th className="py-3.5 px-4">Date</th>
                        <th className="py-3.5 px-4 text-right">Amount Paid</th>
                        <th className="py-3.5 px-4 text-right">Transaction Cost</th>
                        <th className="py-3.5 px-4 text-right">Amount Received</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                        {payments.map((payment) => (
                        <tr key={payment.id} className="hover:bg-slate-50/80 transition">
                            {/* Reference */}
                            <td className="py-3.5 px-4">
                            <div className="font-mono font-bold text-slate-900 flex items-center gap-1.5">
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                                {payment.reference_code || 'N/A'}
                            </div>
                            </td>

                            {/* Customer Info */}
                            <td className="py-3.5 px-4">
                            {payment.user ? (
                                <div className="space-y-0.5">
                                <p className="font-bold text-slate-900 flex items-center gap-1.5">
                                    <User className="w-3 h-3 text-slate-400" />
                                    {payment.user.name}
                                </p>
                                <p className="text-[11px] text-slate-400 flex items-center gap-1">
                                    <Mail className="w-3 h-3 text-slate-300" />
                                    {payment.user.email}
                                </p>
                                </div>
                            ) : (
                                <span className="text-slate-400 italic">Guest Customer</span>
                            )}
                            </td>

                            {/* Date */}
                            <td className="py-3.5 px-4 text-slate-500 whitespace-nowrap">
                            <div className="flex items-center gap-1.5">
                                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                                {new Date(payment.created_at).toLocaleDateString(undefined, {
                                day: 'numeric',
                                month: 'short',
                                year: 'numeric',
                                })}
                            </div>
                            </td>
                            <td className="py-3.5 px-4 text-right font-extrabold text-slate-900 whitespace-nowrap">
                            KES {Number(payment.amount || 0).toLocaleString(undefined, {
                                minimumFractionDigits: 2,
                            })}
                            </td>
                            <td className="py-3.5 px-4 text-right font-extrabold text-slate-900 whitespace-nowrap">
                            KES {Number(payment.transaction_cost || 0).toLocaleString(undefined, {
                                minimumFractionDigits: 2,
                            })}
                            </td>
                            {/* Amount */}
                            <td className="py-3.5 px-4 text-right font-extrabold text-slate-900 whitespace-nowrap">
                            KES {Number(payment.total_received || 0).toLocaleString(undefined, {
                                minimumFractionDigits: 2,
                            })}
                            </td>
                        </tr>
                        ))}
                    </tbody>
                    </table>
                </div>
            </div>
      )}

          {/* Pagination Controls */}
          {pagination && pagination.last_page > 1 && (
            <div className="flex items-center justify-between border-t border-slate-100 p-4 text-xs font-semibold text-slate-600 bg-slate-50">
              <span>
                Page {pagination.current_page} of {pagination.last_page}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={page === 1}
                  onClick={() => setPage((p) => Math.max(p - 1, 1))}
                  className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1 shadow-sm"
                >
                  <ChevronLeft className="w-4 h-4" /> Previous
                </button>
                <button
                  type="button"
                  disabled={page === pagination.last_page}
                  onClick={() => setPage((p) => Math.min(p + 1, pagination.last_page))}
                  className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1 shadow-sm"
                >
                  Next <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}