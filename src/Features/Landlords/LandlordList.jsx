import axios from "@/lib/axios";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Search, ChevronLeft, ChevronRight } from "lucide-react";
import LandlordCard from "./LandlordCard";

const LandlordList = () => {
    const [query, setQuery] = useState('')
    const [page, setPage] = useState(1)
    const queryClient = useQueryClient();

    const {data:landlords, isLoading, isFetching} = useQuery({
        queryKey:['AGENT_LANDLORDS', {query,page}], 
        queryFn:async()=> {
            const {data} = await axios.get(`/api/landlords?page=${page}&query=${query || null}&is_active=false`)
            return data;
        }, 
    });
    const landlordItems = Array.isArray(landlords?.data)
      ? landlords.data
      : Array.isArray(landlords) ? landlords : [];
    const currentPage = Number(landlords?.current_page ?? landlords?.currentPage ?? landlords?.meta?.current_page ?? page);
    const lastPage = Number(landlords?.last_page ?? landlords?.lastPage ?? landlords?.meta?.last_page ?? 1);

  return (
    <>
    <div className="relative w-full sm:max-w-sm my-2">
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
            placeholder="Search landlords..."
            aria-label="Search landlords"
            className="h-11 rounded-xl border-slate-200 bg-white pl-10 pr-10 focus-visible:ring-[#168FC5]"
          />
    </div>
    {isLoading ? (
      <p className="py-8 text-center text-sm text-slate-500">Loading landlords...</p>
    ) : landlordItems.length > 0 ? (
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-4 xl:grid-cols-4">
      {landlordItems.map((landlord) => (
        <LandlordCard
          key={landlord.id}
          landlord={landlord}
          onDeleted={() => queryClient.invalidateQueries({ queryKey: ["AGENT_LANDLORDS"] })}
        />
      ))}
      </div>
    ) : (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
        <p className="font-medium text-[#071D2B]">No landlords found</p>
        <p className="mt-1 text-sm text-slate-500">
          {query ? "Try a different search." : "Add your first landlord to see it listed here."}
        </p>
      </div>
    )}

    {lastPage > 1 && (
      <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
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
    </>
  );
};

export default LandlordList;
