import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "react-router-dom";
import { Building2, CalendarDays, Plus, RefreshCw, Wrench } from "lucide-react";
import axios from "@/lib/axios";

const getRepairs = (response) => {
  const candidates = [
    response?.data?.data?.data,
    response?.data?.data,
    response?.data?.repairs,
    response?.data?.items,
    response?.data,
    response?.repairs,
    response?.items,
    response,
  ];
  return candidates.find(Array.isArray) || [];
};

const formatDate = (value) => {
  if (!value) return "Date not specified";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "Date not specified"
    : date.toLocaleDateString("en-KE", { day: "numeric", month: "short", year: "numeric" });
};

const formatAmount = (value) =>
  `KES ${Number(value || 0).toLocaleString("en-KE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export default function Repairs() {
  const { role } = useParams();
  const addRepairPath = `/account/${role}/add-repairs`;
  const { data, isLoading, isError, error, refetch, isFetching } = useQuery({
    queryKey: ["REPAIRS"],
    queryFn: async () => {
      const { data: response } = await axios.get("/api/repairs");
      return response;
    },
  });
  const repairs = getRepairs(data);
  console.log(repairs);
  return (
    <div className="w-full min-w-0 space-y-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#071D2B] sm:text-3xl">Repairs</h1>
          <p className="mt-1 text-sm leading-6 text-slate-500">View and manage repairs across your properties.</p>
        </div>
        <Link to={addRepairPath} className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#168FC5] px-4 text-sm font-medium text-white hover:bg-[#1179A8]">
          <Plus size={17} /> Add repair
        </Link>
      </header>

      {isLoading ? (
        <div className="flex min-h-64 items-center justify-center rounded-2xl border border-slate-200 bg-white text-sm text-slate-500">
          <span className="mr-3 h-5 w-5 animate-spin rounded-full border-2 border-slate-200 border-t-[#168FC5]" />
          Loading repairs...
        </div>
      ) : isError ? (
        <div className="flex min-h-64 flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white px-5 text-center">
          <p className="text-sm text-slate-600">{error?.response?.data?.message || "Could not load repairs."}</p>
          <button type="button" onClick={() => refetch()} className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#071D2B] px-4 py-2 text-sm font-medium text-white hover:bg-[#12364b]">
            <RefreshCw size={15} className={isFetching ? "animate-spin" : ""} /> Try again
          </button>
        </div>
      ) : repairs.length === 0 ? (
        <div className="flex min-h-[320px] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-5 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-50 text-[#168FC5]"><Wrench size={28} /></div>
          <h2 className="mt-5 text-lg font-semibold text-[#071D2B]">No repairs yet</h2>
          <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">Repairs you record will appear here. Add a repair to start tracking maintenance work.</p>
          <Link to={addRepairPath} className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#168FC5] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#1179A8]"><Plus size={17} /> Add repair</Link>
        </div>
      ) : (
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 px-4 py-4 sm:px-5">
            <div>
              <h2 className="font-semibold text-[#071D2B]">Repair records</h2>
              <p className="mt-1 text-sm text-slate-500">{repairs.length} {repairs.length === 1 ? "repair" : "repairs"} recorded</p>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-sky-50 text-[#168FC5]"><Wrench size={20} /></div>
          </div>
          <div className="divide-y divide-slate-100">
            {repairs.map((repair) => {
              const id = repair.id ?? repair.repair_id;
              return (
                <article key={id} className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
                  <div className="min-w-0">
                    <p className="mt-1 line-clamp-2 break-all font-figtree text-base leading-6 text-slate-500">
                      {repair.description || "No description provided."}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1.5">
                        <Building2 size={14} /> 
                        {repair.property || repair.property_name || "Property not specified"}
                        {(repair.unit || repair.unit_name) ? ` / ${repair.unit || repair.unit_name}` : ""}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarDays size={14} /> 
                        {formatDate(repair.created_at || repair.date)}
                      </span>
                      <span className="font-medium text-slate-700">
                        {formatAmount(repair.cost ?? repair.total_cost)}
                      </span>
                    </div>
                  </div>
                  <Link 
                  to={`${addRepairPath}?repair_id=${encodeURIComponent(id)}`} 
                  className="inline-flex shrink-0 items-center justify-center rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:border-[#168FC5] hover:text-[#168FC5]">
                    Edit
                  </Link>
                </article>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
