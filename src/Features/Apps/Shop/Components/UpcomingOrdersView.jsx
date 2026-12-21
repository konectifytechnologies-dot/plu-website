import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';
import useQueryParams from '@/hooks/useSearchParams';
import { 
  Calendar, 
  Clock, 
  Package, 
  Phone, 
  Mail, 
  Search, 
  AlertCircle, 
  CheckCircle2, 
  ChevronRight,
  Filter
} from 'lucide-react';
import MarkAsFulfilled from './MarkOrderAsFullfilled';





export default function UpcomingOrdersView() {
  const {params} = useQueryParams()
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDateFilter, setSelectedDateFilter] = useState('all');
  const query = ['UPCOMING_ORDERS', { id:params?.siteid, searchTerm, date:selectedDateFilter}];

  // Fetch upcoming unfulfilled orders from Laravel API
  const { data: orders, isLoading, isError } = useQuery({
    queryKey: ['UPCOMING_ORDERS', { id:params?.siteid, searchTerm, date:selectedDateFilter}],
    queryFn: async () => {
      const {data} = await axios.get(`/api/v2/current/orders/${params?.siteid}?searchTerm=${searchTerm}&date=${selectedDateFilter}`)
      return data;
    },
  });

  const todayStr = new Date().toLocaleDateString('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});
console.log(orders);

  const todayCount = orders ? orders.filter((o) => o.delivery_date === todayStr).length : 0
  const upcomingCount = orders ? orders.filter((o) => o.delivery_date > todayStr).length : 0



  

  if (isError) {
    return (
      <div className="p-6 bg-red-50 border border-red-200 rounded-xl text-center text-red-600 text-xs font-semibold flex items-center justify-center gap-2">
        <AlertCircle className="w-4 h-4" />
        Failed to load upcoming orders. Please refresh the page.
      </div>
    );
  }

  return (
    <div className="space-y-6  p-4 sm:p-6 font-sans">
      {/* Header & Stats */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            Delivery Schedule
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Manage upcoming and unfulfilled orders requiring dispatch.
          </p>
        </div>

        {/* Stats Badges */}
        <div className="flex flex-col md:flex-row md:items-center gap-3">
          <div className="bg-amber-50 border border-amber-200 px-3.5 py-2 rounded-xl flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
            <div className="text-left">
              <p className="text-[10px] font-bold text-amber-700 uppercase tracking-wider">Due Today</p>
              <p className="text-sm font-extrabold text-amber-900">{todayCount} Orders</p>
            </div>
          </div>

          <div className="bg-slate-100 border border-slate-200 px-3.5 py-2 rounded-xl">
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Upcoming</p>
            <p className="text-sm font-extrabold text-slate-800">{upcomingCount} Orders</p>
          </div>
        </div>
      </div>

      {/* Controls Bar (Search & Quick Filter) */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        {/* Search Bar */}
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search order #, customer, phone..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white border border-slate-200 rounded-md pl-9 pr-3 py-2 text-xs font-medium focus:outline-none focus:ring-1 focus:ring-slate-900"
          />
        </div>

        {/* Date Filter Tabs */}
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-md w-full sm:w-auto">
          {(['all', 'today', 'upcoming'] ).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setSelectedDateFilter(tab)}
              className={`flex-1 sm:flex-none px-4 py-1.5 text-xs font-semibold rounded-lg capitalize transition ${
                selectedDateFilter === tab
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>
      {isLoading && (
            <div className="p-8 text-center space-y-3">
                <div className="w-8 h-8 border-2 border-black border-t-transparent rounded-full animate-spin mx-auto" />
                <p className="text-xs font-medium text-slate-500">Loading orders schedule...</p>
            </div>
      )}

      {/* Orders Cards Grid */}
      {orders && (
        <div>
            {orders.length === 0 ? (
                <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center space-y-3">
                <Package className="w-10 h-10 text-slate-300 mx-auto" />
                <p className="text-sm font-bold text-slate-700">No orders found</p>
                <p className="text-xs text-slate-400">
                    There are no pending deliveries matching your current criteria.
                </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {orders.map((order) => {
                    const isToday = order.delivery_date === todayStr;
                    return (
                    <div
                        key={order.id}
                        className={`bg-white rounded-2xl border transition flex flex-col justify-between ${
                        isToday
                            ? 'border-amber-300 shadow-sm ring-1 ring-amber-300/50'
                            : 'border-slate-200 hover:border-slate-300'
                        }`}
                    >
                        {/* Card Top / Delivery Meta */}
                        <div className="p-5 space-y-4">
                        <div className="flex items-center justify-between">
                            <span
                            className={`text-[11px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1.5 ${
                                isToday
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-slate-100 text-slate-700'
                            }`}
                            >
                            <Calendar className="w-3.5 h-3.5" />
                            {isToday ? 'Deliver Today' : order.delivery_date}
                            </span>

                            {order.delivery_time_slot && (
                            <span className="text-xs text-slate-500 font-medium flex items-center gap-1">
                                <Clock className="w-3.5 h-3.5 text-slate-400" />
                                {order.delivery_time}
                            </span>
                            )}
                        </div>

                        {/* Order Number & Customer Info */}
                        <div>
                            <div className="flex items-center justify-between">
                            <h3 className="text-base font-extrabold text-slate-900">
                                {order.order_number}
                            </h3>
                            <span className="text-sm font-extrabold text-slate-900">
                                KES {order.total.toLocaleString()}
                            </span>
                            </div>

                            <p className="text-xs font-bold text-slate-700 mt-1">{order.customer_name}</p>

                            <div className="space-y-1 mt-2 text-xs text-slate-500 font-medium">
                            <div className="flex items-center gap-2">
                                <Phone className="w-3.5 h-3.5 text-slate-400" />
                                <a href={`tel:${order.customer_number}`} className="hover:underline">
                                {order.customer_number}
                                </a>
                            </div>
                            {order.customer_email && (
                                <div className="flex items-center gap-2">
                                <Mail className="w-3.5 h-3.5 text-slate-400" />
                                <span className="truncate">{order.customer_email}</span>
                                </div>
                            )}
                            </div>
                        </div>

                        {/* Items List */}
                        <div className="border-t border-slate-100 pt-3 space-y-1.5">
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                            Items ({order.items?.length || 0})
                            </p>
                            <ul className="space-y-1 max-h-24 overflow-y-auto pr-1">
                            {order.items?.map((item) => (
                                <li key={item.id} className="text-sm text-slate-700 flex justify-between">
                                <p className="truncate pr-2">
                                    <span className="font-semibold text-slate-900">{item.quantity}x</span>{' '}
                                    <span>{item.product_name}</span>
                                    <strong className='font-medium font-figtree block'>Product Type: {item.product_type}</strong>
                                    {item.meta_data && (
                                      <div className="space-y-1">
                                        {Object.entries(item.meta_data).map(([key, value]) => (
                                          <div key={key} className="text-sm">
                                            <span className="font-semibold text-slate-700">{key}: </span>
                                            <span className="text-slate-600">{value}</span>
                                          </div>
                                        ))}
                                      </div>
                                    )}
                                    {item.variants && (
                                      <div>
                                        {item.variants.map((item)=> (
                                         <p className='flex items-center gap-2 font-medium font-figtree'>
                                            <span>{item.title}</span>
                                            <span>{item.value}</span>
                                         </p>
                                        ))}
                                      </div>
                                    )}
                                </p>
                                <span className="font-medium text-slate-500 flex-shrink-0">
                                    KES {item.total}
                                </span>
                                </li>
                            ))}
                            </ul>
                        </div>
                        </div>

                        {/* Card Action Footer */}
                        <div className="p-4 bg-slate-50 border-t border-slate-100 rounded-b-2xl flex items-center justify-between">
                        <span className="text-xs font-semibold text-amber-600 uppercase tracking-wider">
                            Unfulfilled
                        </span>
                        <MarkAsFulfilled id={order.id} query={query} />
                        </div>
                    </div>
                    );
                })}
                </div>
            )}
        </div>
      )}
    </div>
  );
}