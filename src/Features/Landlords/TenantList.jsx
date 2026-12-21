import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Search, ChevronLeft, ChevronRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import axios from "@/lib/axios";
import AddTenant from "./AddTenant";
import TenantCard from "./TenantCard";

export default function TenantList() {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const queryClient = useQueryClient();
  const { data: response, isLoading, isFetching, isError } = useQuery({
    queryKey: ["ALL_TENANTS", { query, page }],
    queryFn: async () => {
      const { data } = await axios.get("/api/tenants", {
        params: { page, query: query || null },
      });
      return data;
    },
  });

  const tenantItems = response?.data?.data ?? response?.data ?? response?.items ?? response;
  const tenants = Array.isArray(tenantItems) ? tenantItems : [];
  const currentPage = Number(
    response?.current_page ?? response?.currentPage ?? response?.meta?.current_page ??
      response?.data?.current_page ?? page
  );
  const lastPage = Number(
    response?.last_page ?? response?.lastPage ?? response?.meta?.last_page ??
      response?.data?.last_page ?? 1
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-sm">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <Input
            type="search"
            value={query}
            onChange={(event) => {
              setPage(1);
              setQuery(event.target.value);
            }}
            placeholder="Search tenants..."
            aria-label="Search tenants"
            className="h-11 rounded-xl border-slate-200 bg-white pl-10 pr-10 focus-visible:ring-[#168FC5]"
          />
        </div>
        <div className="sm:w-48">
          <AddTenant />
        </div>
      </div>

      {isLoading ? (
        <p className="py-8 text-center text-sm text-slate-500">Loading tenants...</p>
      ) : isError ? (
        <p className="rounded-2xl border border-red-100 bg-red-50 px-6 py-10 text-center text-sm text-red-700">
          Could not load tenants. Please try again.
        </p>
      ) : tenants.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-4 2xl:grid-cols-4">
          {tenants.map((tenant) => (
            <TenantCard
              key={tenant.id}
              tenant={tenant}
              onTenantUpdated={() => queryClient.invalidateQueries({ queryKey: ["ALL_TENANTS"] })}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
          <p className="font-medium text-[#071D2B]">No tenants found</p>
          <p className="mt-1 text-sm text-slate-500">
            {query ? "Try a different search." : "Add your first tenant to see them listed here."}
          </p>
        </div>
      )}

      {lastPage > 1 && (
        <div className="flex items-center justify-between border-t border-slate-100 pt-4">
          <span className="text-sm text-slate-500">Page {currentPage} of {lastPage}</span>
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
}
