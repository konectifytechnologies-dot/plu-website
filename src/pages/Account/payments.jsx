
import AddPayment from "@/Features/Property/AddPayment";
import {
  CreditCard,
  ReceiptText,
  CalendarDays,
  Building2,
  UserRound,
  Hash,
} from "lucide-react";
import axios from "@/lib/axios";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Search, ChevronLeft, ChevronRight } from "lucide-react";



const formatAmount = (amount) =>
  `KES ${Number(amount || 0).toLocaleString("en-KE", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const formatDate = (date) => {
  if (!date) return "—";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "—";

  return parsedDate.toLocaleDateString("en-KE", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const PaymentStatus = ({ status }) => {
  const normalizedStatus = String(status || "pending").toLowerCase();

  const styles = {
    paid: "bg-emerald-50 text-emerald-700",
    completed: "bg-emerald-50 text-emerald-700",
    pending: "bg-amber-50 text-amber-700",
    failed: "bg-red-50 text-red-700",
    overdue: "bg-red-50 text-red-700",
    partial: "bg-sky-50 text-sky-700",
  };

  return (
    <span
      className={`inline-flex w-fit items-center rounded-full px-2.5 py-1 text-xs font-medium ${
        styles[normalizedStatus] || "bg-slate-100 text-slate-600"
      }`}
    >
      {normalizedStatus.charAt(0).toUpperCase() +
        normalizedStatus.slice(1)}
    </span>
  );
};

const PaymentDetails = ({ payment }) => (
  <>
    <div className="flex items-start gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-[#168FC5]">
        <ReceiptText size={20} />
      </div>

      <div className="min-w-0 flex-1">
        <p className="break-words font-semibold text-[#071D2B]">
          {payment.reference || `PAY-${payment.id}`}
        </p>
        <p className="mt-1 text-xs text-slate-500">
          {payment.payment_method || "Payment method not specified"}
        </p>
      </div>

      <PaymentStatus status={payment.status} />
    </div>

    <div className="grid grid-cols-1 gap-4 border-t border-slate-100 pt-4 sm:grid-cols-2">
      <div className="flex min-w-0 items-start gap-2.5">
        <UserRound size={16} className="mt-0.5 shrink-0 text-slate-400" />
        <div className="min-w-0">
          <p className="text-xs text-slate-500">Tenant</p>
          <p className="mt-1 break-words text-sm font-medium text-[#071D2B]">
            {payment.tenant?.name || payment.tenant_name || "—"}
          </p>
        </div>
      </div>

      <div className="flex min-w-0 items-start gap-2.5">
        <Building2 size={16} className="mt-0.5 shrink-0 text-slate-400" />
        <div className="min-w-0">
          <p className="text-xs text-slate-500">Property / Unit</p>
          <p className="mt-1 break-words text-sm font-medium text-[#071D2B]">
            {payment.property?.name || payment.property_name || "—"}
          </p>
          <p className="mt-0.5 break-words text-xs text-slate-500">
            {payment.unit?.name || payment.unit_name || "Unit not specified"}
          </p>
        </div>
      </div>

      <div className="flex items-start gap-2.5">
        <CalendarDays size={16} className="mt-0.5 shrink-0 text-slate-400" />
        <div>
          <p className="text-xs text-slate-500">Payment Date</p>
          <p className="mt-1 text-sm font-medium text-[#071D2B]">
            {formatDate(payment.payment_date)}
          </p>
        </div>
      </div>

      <div className="flex items-start gap-2.5">
        <CreditCard size={16} className="mt-0.5 shrink-0 text-slate-400" />
        <div>
          <p className="text-xs text-slate-500">Amount</p>
          <p className="mt-1 break-words text-sm font-bold text-[#071D2B]">
            {formatAmount(payment.amount)}
          </p>
        </div>
      </div>
    </div>
  </>
);

const Payments = ({
  loading = false,
  onAddPayment,
}) => {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

   const {
    data,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ["PAYMENTS", { query, page }],
    queryFn: async () => {
      const { data } = await axios.get("/api/payments", {
        params: {
          ...(query.trim() ? { query: query.trim() } : {}),
          ...(page ? { page } : {}),
        },
      });
      return data ?? [];
    },
  });
  const paymentItems = data?.data?.data ?? data?.data ?? data?.items ?? data;
  const payments = Array.isArray(paymentItems) ? paymentItems : [];
  const currentPage = Number(data?.current_page ?? data?.currentPage ?? data?.meta?.current_page ?? page);
  const lastPage = Number(data?.last_page ?? data?.lastPage ?? data?.meta?.last_page ?? 1);
  const hasPayments = payments.length > 0;
  return (
    <div className="w-full min-w-0 space-y-5 sm:space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-2xl font-sans font-bold tracking-tight text-[#071D2B] sm:text-3xl">
            Payments
          </h1>
          <p className="mt-1 max-w-2xl font-figtree text-sm leading-6 text-slate-500">
            Track and manage rent payments and other property-related
            transactions.
          </p>
        </div>

        <div className="w-full shrink-0 sm:w-auto">
          <AddPayment />
        </div>
      </div>

      <div className="relative w-full sm:max-w-sm">
        <Search
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
        />
        <Input
          type="search"
          value={query}
          onChange={(event) => {
            setPage(1);
            setQuery(event.target.value);
          }}
          placeholder="Search payments..."
          aria-label="Search payments"
          className="h-11 rounded-xl border-slate-200 bg-white pl-10 pr-10 focus-visible:ring-[#168FC5]"
        />
      </div>

      {/* Loading State */}
      {loading || isLoading ? (
        <div className="flex min-h-64 items-center justify-center rounded-xl border border-slate-200 bg-white px-4">
          <div className="flex items-center gap-3 text-sm text-slate-500">
            <div className="h-5 w-5 animate-spin rounded-full border-2 border-slate-200 border-t-[#168FC5]" />
            Loading payments...
          </div>
        </div>
      ) : isError ? (
        <div className="flex min-h-64 flex-col items-center justify-center rounded-xl border border-slate-200 bg-white px-4 text-center">
          <p className="text-sm text-slate-600">
            {error?.response?.data?.message || "Could not load payments."}
          </p>
          <button
            type="button"
            onClick={() => refetch()}
            className="mt-4 rounded-lg bg-[#071D2B] px-4 py-2 text-sm font-medium text-white hover:bg-[#12364b]"
          >
            Try again
          </button>
        </div>
      ) : !hasPayments ? (
        /* Empty State */
        <div className="flex min-h-[320px] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-12 text-center sm:min-h-[380px] sm:px-8">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-50 text-[#168FC5] sm:h-16 sm:w-16">
            <ReceiptText size={30} strokeWidth={1.6} />
          </div>

          <h2 className="mt-5 text-lg font-semibold font-sans text-[#071D2B] sm:text-xl">
            {query ? "No payments found" : "No payments yet"}
          </h2>

          <p className="mt-2 max-w-md text-base font-figtree leading-6 text-slate-500">
            {query
              ? "Try adjusting your search to find a payment."
              : "Payments you record will appear here. Add your first payment to start tracking rent collections and other transactions."}
          </p>

          <div className="mt-6 w-full sm:w-auto">
            
          </div>
        </div>
      ) : (
        /* Payment Records */
        <div className="min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-4 py-4 sm:px-5">
            <div className="min-w-0">
              <h2 className="font-semibold text-[#071D2B] font-sans">
                Payment Records
              </h2>
              <p className="mt-1 text-sm text-slate-500 font-figtree">
                {payments.length}{" "}
                {payments.length === 1 ? "payment" : "payments"} recorded
              </p>
            </div>

            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-[#168FC5]">
              <CreditCard size={20} />
            </div>
          </div>

          {/* Mobile: Payment Cards */}
          <div className="space-y-3 p-3 sm:p-4 lg:hidden">
            {payments.map((payment) => (
              <article
                key={payment.id}
                className="min-w-0 space-y-4 rounded-xl border border-slate-200 p-4"
              >
                <PaymentDetails payment={payment} />
              </article>
            ))}
          </div>

          {/* Tablet and Desktop: Table */}
          <div className="hidden overflow-x-auto lg:block">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="whitespace-nowrap px-5 py-4 font-medium">
                    Payment
                  </th>
                  <th className="px-5 py-4 font-medium">Tenant</th>
                  <th className="px-5 py-4 font-medium">Property / Unit</th>
                  <th className="whitespace-nowrap px-5 py-4 font-medium">
                    Date
                  </th>
                  <th className="whitespace-nowrap px-5 py-4 font-medium">
                    Amount
                  </th>
                  
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {payments.map((payment) => (
                  <tr
                    key={payment.id}
                    className="transition-colors hover:bg-slate-50/70"
                  >
                    <td className="px-5 py-4">
                      <p className="font-medium text-[#071D2B]">
                        {payment.reference || `PAY-${payment.id}`}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {payment.payment_method || "Not specified"}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-slate-700">
                      <p className="font-medium text-slate-700">
                        {payment.user || "—"}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        Payment For: {payment.payment_type || "—"}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <p className="font-medium text-slate-700">
                        {payment.property || payment.property_name || "—"}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {payment.unit?.name || payment.unit_name || "—"}
                      </p>
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-slate-600">
                      {formatDate(payment.date)}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 font-semibold text-[#071D2B]">
                      {formatAmount(payment.amount_paid)}
                    </td>

                    
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {!loading && !isLoading && !isError && lastPage > 1 && (
        <div className="flex items-center justify-between border-t border-slate-100 pt-4">
          <span className="text-sm text-slate-500">
            Page {currentPage} of {lastPage}
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setPage((current) => Math.max(1, current - 1))}
              disabled={currentPage <= 1 || isFetching}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <ChevronLeft size={16} /> Previous
            </button>
            <button
              type="button"
              onClick={() => setPage((current) => Math.min(lastPage, current + 1))}
              disabled={currentPage >= lastPage || isFetching}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Next <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Payments;
