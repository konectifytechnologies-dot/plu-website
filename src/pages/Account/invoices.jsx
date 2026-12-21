import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, FileText, Search } from "lucide-react";
import axios from "@/lib/axios";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const formatAmount = (amount) =>
  `KES ${Number(amount || 0).toLocaleString("en-KE", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const formatDate = (date) => {
  if (!date) return "—";
  const parsed = new Date(date);
  return Number.isNaN(parsed.getTime())
    ? date
    : parsed.toLocaleDateString("en-KE", { day: "numeric", month: "short", year: "numeric" });
};

const statusStyle = (status) => {
  const normalized = String(status || "pending").toLowerCase();
  if (["paid", "completed", "successful"].includes(normalized)) return "bg-emerald-50 text-emerald-700";
  if (["overdue", "failed"].includes(normalized)) return "bg-red-50 text-red-700";
  return "bg-amber-50 text-amber-800";
};

export default function Invoices() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [page, setPage] = useState(1);

  const { data, isLoading, isError, error, refetch, isFetching } = useQuery({
    queryKey: ["INVOICES", { query, status, page }],
    queryFn: async () => {
      const { data: response } = await axios.get("/api/invoices", {
        params: {
          ...(query.trim() ? { query: query.trim() } : {}),
          ...(status !== "all" ? { status } : {}),
          page,
        },
      });
      return response;
    },
  });

  const invoices = data?.data?.data ?? data?.data ?? data?.items ?? [];
  const rows = Array.isArray(invoices) ? invoices : [];
  const currentPage = Number(data?.current_page ?? data?.data?.current_page ?? data?.meta?.current_page ?? page);
  const lastPage = Number(data?.last_page ?? data?.data?.last_page ?? data?.meta?.last_page ?? 1);

  const updateStatus = (value) => {
    setStatus(value);
    setPage(1);
  };

  return (
    <main className="w-full min-w-0 space-y-5 sm:space-y-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight text-[#071D2B] sm:text-3xl">Invoices</h1>
        <p className="mt-1 text-sm leading-6 text-slate-500">Review rent invoices and track what has been paid or is still due.</p>
      </header>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-sm">
          <Search aria-hidden="true" size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <Input
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setPage(1);
            }}
            placeholder="Search invoices..."
            aria-label="Search invoices"
            className="h-11 rounded-xl border-slate-200 bg-white pl-10"
          />
        </div>

        <Tabs value={status} onValueChange={updateStatus}>
          <TabsList className="grid h-11 w-full grid-cols-3 rounded-xl bg-slate-100 sm:w-auto sm:min-w-72">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="paid">Paid</TabsTrigger>
            <TabsTrigger value="pending">Pending</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {isLoading ? (
        <div className="flex min-h-64 items-center justify-center rounded-xl border border-slate-200 bg-white">
          <div className="flex items-center gap-3 text-sm text-slate-500">
            <span className="h-5 w-5 animate-spin rounded-full border-2 border-slate-200 border-t-[#168FC5]" />
            Loading invoices…
          </div>
        </div>
      ) : isError ? (
        <div className="flex min-h-64 flex-col items-center justify-center rounded-xl border border-slate-200 bg-white px-4 text-center">
          <p className="text-sm text-slate-600">{error?.response?.data?.message || "Could not load invoices."}</p>
          <button type="button" onClick={() => refetch()} className="mt-4 rounded-lg bg-[#071D2B] px-4 py-2 text-sm font-medium text-white">
            Try again
          </button>
        </div>
      ) : rows.length === 0 ? (
        <div className="flex min-h-72 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-12 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-50 text-[#168FC5]">
            <FileText size={28} strokeWidth={1.7} />
          </span>
          <h2 className="mt-4 text-lg font-semibold text-[#071D2B]">{query || status !== "all" ? "No invoices found" : "No invoices yet"}</h2>
          <p className="mt-1 max-w-md text-sm leading-6 text-slate-500">Try changing your search or selecting another invoice status.</p>
        </div>
      ) : (
        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 px-4 py-4 sm:px-5">
            <div>
              <h2 className="font-semibold text-[#071D2B]">Rent invoices</h2>
              <p className="mt-1 text-xs text-slate-500">{rows.length} {rows.length === 1 ? "invoice" : "invoices"} on this page</p>
            </div>
            {isFetching && <span className="text-xs text-slate-400">Updating…</span>}
          </div>

          <div className="divide-y divide-slate-100 sm:hidden">
            {rows.map((invoice) => (
              <article key={invoice.id} className="space-y-3 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="break-words text-sm font-semibold text-[#071D2B]">{invoice.invoice_number || `INV-${invoice.id}`}</p>
                    <p className="mt-1 truncate text-xs text-slate-500">{invoice.user_name || invoice.tenant?.name || invoice.tenant_name || "Rent invoice"}</p>
                  </div>
                  <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium capitalize ${statusStyle(invoice.status)}`}>{invoice.status || "Pending"}</span>
                </div>
                <div className="flex items-end justify-between gap-3">
                  <div>
                    <p className="text-xs text-slate-500">Due {formatDate(invoice.due_on || invoice.due_date)}</p>
                    <p className="mt-1 text-sm font-bold text-[#071D2B]">{formatAmount(invoice.total_amount ?? invoice.amount)}</p>
                  </div>
                  <Link to={`/invoice/${invoice.id}`} className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-[#071D2B] hover:bg-slate-50">View invoice</Link>
                </div>
              </article>
            ))}
          </div>

          <div className="hidden overflow-x-auto sm:block">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-3">Invoice</th>
                  <th className="px-5 py-3">Tenant / Unit</th>
                  <th className="px-5 py-3">Due date</th>
                  <th className="px-5 py-3">Amount</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3 text-right"> </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {rows.map((invoice) => (
                  <tr key={invoice.id} className="hover:bg-slate-50/70">
                    <td className="px-5 py-4 font-medium text-[#071D2B]">{invoice.invoice_number || `INV-${invoice.id}`}</td>
                    <td className="px-5 py-4">{invoice.user_name || invoice.tenant?.name || invoice.tenant_name || invoice.shop_location || "—"}</td>
                    <td className="px-5 py-4">{formatDate(invoice.due_on || invoice.due_date)}</td>
                    <td className="px-5 py-4 font-semibold">{formatAmount(invoice.total_amount ?? invoice.amount)}</td>
                    <td className="px-5 py-4"><span className={`rounded-full px-2.5 py-1 text-xs font-medium capitalize ${statusStyle(invoice.status)}`}>{invoice.status || "Pending"}</span></td>
                    <td className="px-5 py-4 text-right"><Link to={`/invoice/${invoice.id}`} className="font-medium text-[#168FC5] hover:underline">View</Link></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {lastPage > 1 && (
            <nav aria-label="Invoice pagination" className="flex items-center justify-between border-t border-slate-100 px-4 py-3 sm:px-5">
              <span className="text-xs text-slate-500">Page {currentPage} of {lastPage}</span>
              <div className="flex items-center gap-2">
                <button type="button" aria-label="Previous page" disabled={currentPage <= 1} onClick={() => setPage((current) => Math.max(1, current - 1))} className="inline-flex h-9 items-center gap-1 rounded-lg border border-slate-200 px-3 text-xs font-medium text-slate-700 disabled:opacity-40">
                  <ChevronLeft size={15} /> Previous
                </button>
                <button type="button" aria-label="Next page" disabled={currentPage >= lastPage} onClick={() => setPage((current) => Math.min(lastPage, current + 1))} className="inline-flex h-9 items-center gap-1 rounded-lg border border-slate-200 px-3 text-xs font-medium text-slate-700 disabled:opacity-40">
                  Next <ChevronRight size={15} />
                </button>
              </div>
            </nav>
          )}
        </section>
      )}
    </main>
  );
}
