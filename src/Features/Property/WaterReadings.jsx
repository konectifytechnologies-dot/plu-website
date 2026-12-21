import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useParams } from "react-router";
import {
  Activity,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Droplets,
  DoorOpen,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import Loader from "@/components/reusable/loading";
import axios from "@/lib/axios";
import { toast } from "sonner";
import AddWaterReading from "./AddWaterReading";

const PAGE_SIZE = 8;
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export default function WaterReadings() {
  const { id } = useParams();
  const queryClient = useQueryClient();
  const [page, setPage] = useState(1);
  const [year, setYear] = useState(new Date().getFullYear());
  const [month, setMonth] = useState("");
  const [search, setSearch] = useState("");
  const { data: result, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["PROPERTY_READINGS", { id, page, year, month, search }],
    queryFn: async () => {
      const { data } = await axios.get(`/api/property/readings/${id}`, {
        params: {
          page,
          year,
          ...(month ? { month } : {}),
          ...(search.trim() ? { search: search.trim() } : {}),
        },
      });
      const source = Array.isArray(data)
        ? data
        : data?.items ?? data?.data?.items ?? data?.data?.data ?? data?.data ?? data?.readings ?? [];
      const items = Array.isArray(source) ? source : [];
      const meta = Array.isArray(data)
        ? {}
        : data?.meta ?? data?.data?.meta ?? (Array.isArray(data?.items) ? data : null) ?? data?.data ?? data ?? {};

      return {
        items,
        currentPage: Number(meta.currentPage ?? meta.current_page ?? page),
        lastPage: Number(meta.last_page ?? meta.lastPage ?? 0),
        total: Number(meta.total ?? items.length),
        isServerPaginated: Boolean(meta.isServerPaginated ?? meta.last_page ?? meta.lastPage),
      };
    },
    enabled: Boolean(id),
  });
  const filterControls = (
    <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center justify-between gap-3 rounded-xl bg-[#F3F7FA] p-1 sm:justify-start">
        <button
          type="button"
          onClick={() => { setPage(1); setYear((value) => value - 1); }}
          aria-label="Previous year"
          className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-600 transition hover:bg-white hover:text-[#168FC5]"
        >
          <ChevronLeft size={18} />
        </button>
        <span className="min-w-16 text-center font-figtree font-semibold text-[#071D2B]">
          {year}
        </span>
        <button
          type="button"
          onClick={() => { setPage(1); setYear((value) => value + 1); }}
          aria-label="Next year"
          className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-600 transition hover:bg-white hover:text-[#168FC5]"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <select
          value={month}
          onChange={(event) => {
            setPage(1);
            setMonth(event.target.value ? Number(event.target.value) : "");
          }}
          aria-label="Filter readings by month"
          className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:border-[#168FC5] focus:ring-2 focus:ring-[#168FC5]/15"
        >
          <option value="">All months</option>
          {MONTHS.map((name, index) => (
            <option key={name} value={index + 1}>{name}</option>
          ))}
        </select>

        <div className="relative w-full sm:w-64">
          <Search size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <Input
            type="search"
            value={search}
            onChange={(event) => { setPage(1); setSearch(event.target.value); }}
            placeholder="Search readings..."
            aria-label="Search water readings"
            className="h-10 rounded-xl border-slate-200 bg-white pl-9 pr-9 focus-visible:ring-[#168FC5]"
          />
          {search && (
            <button
              type="button"
              onClick={() => { setPage(1); setSearch(""); }}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
            >
              <X size={16} />
            </button>
          )}
        </div>
      </div>
    </div>
  );

  const handleDelete = async (readingId) => {
    try {
      const { data } = await axios.delete(`/api/utility/${readingId}`);
      if (data?.code === 3) {
        toast.error(data?.error || "Could not delete water reading.");
        return;
      }
      toast.success(data?.message || "Water reading deleted successfully.");
      await queryClient.invalidateQueries({
        queryKey: ["PROPERTY_READINGS", { id }],
      });
    } catch (deleteError) {
      toast.error(
        deleteError.response?.data?.message ||
          "Failed to delete water reading. Please try again."
      );
    }
  };

  if (isLoading) {
    return (
      <div className="min-w-0 space-y-5">
        <h2 className="text-lg font-figtree font-semibold text-[#071D2B]">Property Water Readings</h2>
        {filterControls}
        <Loader message="Loading Water Readings" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-w-0 space-y-5">
        <h2 className="text-lg font-figtree font-semibold text-[#071D2B]">Property Water Readings</h2>
        {filterControls}
        <div className="flex min-h-56 flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white px-6 py-10 text-center">
          <p className="font-figtree font-semibold text-[#071D2B]">Could not load water readings</p>
          <p className="mt-1 text-sm text-slate-500">
            {error.response?.data?.message || "Please try again."}
          </p>
          <button
            type="button"
            onClick={() => refetch()}
            className="mt-4 rounded-lg bg-[#071D2B] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#12364b]"
          >
            Try again
          </button>
        </div>
      </div>
    );
  }

  const items = result?.items ?? [];
  const lastPage = result?.isServerPaginated
    ? result.lastPage
    : Math.max(1, Math.ceil(items.length / PAGE_SIZE));
  const readings = result?.isServerPaginated
    ? items
    : items.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const firstItem = result?.total === 0
    ? 0
    : (page - 1) * (result?.isServerPaginated ? items.length : PAGE_SIZE) + 1;
  const lastItem = result?.isServerPaginated
    ? Math.min((page - 1) * items.length + items.length, result.total)
    : Math.min(page * PAGE_SIZE, items.length);

  return (
    <div className="min-w-0 space-y-5">
      <div>
        <h2 className="text-lg font-figtree font-semibold text-[#071D2B]">
          Property Water Readings
        </h2>
        <p className="mt-1 text-sm font-figtree text-slate-500">
          Review water meter readings recorded for this property.
        </p>
      </div>

      {filterControls}

      <div className="flex flex-wrap items-center gap-3 text-sm">
        <span className="rounded-lg bg-sky-50 px-3 py-2 font-figtree font-medium text-[#168FC5]">
          {result?.total ?? items.length} {result?.total === 1 ? "reading" : "readings"}
        </span>
      </div>

      {readings.length > 0 ? (
        <>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 2xl:grid-cols-3">
            {readings.map((reading, index) => (
              <ReadingCard
                key={reading.id ?? `${reading.unit_id}-${reading.created_at ?? index}`}
                reading={reading}
                onDelete={handleDelete}
              />
            ))}
          </div>

          {lastPage > 1 && (
            <div className="flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-slate-500">
                Showing {firstItem}–{lastItem} of {result?.total ?? items.length} readings
              </p>
              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setPage((current) => Math.max(1, current - 1))}
                  disabled={page <= 1}
                  className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Previous
                </button>
                <span className="px-2 text-sm text-slate-500">
                  Page {page} of {lastPage}
                </span>
                <button
                  type="button"
                  onClick={() => setPage((current) => Math.min(lastPage, current + 1))}
                  disabled={page >= lastPage}
                  className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </>
      ) : (
        <div className="flex min-h-56 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-10 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-50 text-[#168FC5]">
            <Droplets size={24} />
          </div>
          <h3 className="mt-4 font-figtree font-semibold text-[#071D2B]">
            No water readings yet
          </h3>
          <p className="mt-1 max-w-sm text-sm text-slate-500">
            Water meter readings recorded for this property will appear here.
          </p>
        </div>
      )}
    </div>
  );
}

function ReadingCard({ reading, onDelete }) {
  const current = Number(reading.current_reading ?? reading.reading ?? 0);
  const previous = reading.previous_reading;
  const consumption = reading.consumption ?? (
    previous !== undefined && previous !== null
      ? current - Number(previous)
      : null
  );
  const recordedAt = reading.created_at ?? reading.reading_date ?? reading.date;
  const dateLabel = recordedAt
    ? new Date(recordedAt).toLocaleDateString("en-KE", {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : "Date not provided";

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md sm:p-5">
      <div className="flex items-start gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-[#168FC5]">
          <Droplets size={22} />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-lg font-semibold font-figtree text-[#071D2B]">
            {reading?.house ?? reading.unit_name ?? `Unit ${reading.unit_id ?? ""}`}
          </h3>
          <h6 className="truncate text-base font-semibold font-figtree text-[#071D2B]">
            Property: {reading.property} . {reading.tenant && reading.tenant}
          </h6>
          <p className="mt-1 flex items-center gap-1.5 text-sm font-figtree text-slate-500">
            <CalendarDays size={14} /> {dateLabel}
          </p>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <ReadingValue label="Current Reading" value={`${current.toLocaleString("en-KE")} units`} />
        {previous !== undefined && previous !== null ? (
          <ReadingValue label="Previous Reading" value={`${Number(previous).toLocaleString("en-KE")} units`} />
        ) : (
          <div className="rounded-xl bg-[#F3F7FA] p-3">
            <div className="flex items-center gap-1.5 text-xs text-slate-500">
              <DoorOpen size={15} /> Unit
            </div>
            <p className="mt-2 break-words text-base font-figtree font-bold text-[#071D2B]">
              {reading.unit?.name ?? reading.unit_name ?? `#${reading.unit_id ?? "—"}`}
            </p>
          </div>
        )}
        {consumption !== null && (
          <ReadingValue label="Consumption" value={`${Number(consumption).toLocaleString("en-KE")} units`} />
        )}
      </div>

      <div className="mt-4 flex justify-end gap-2 border-t border-slate-100 pt-4">
        <AddWaterReading initialValue={reading} />
        <button
          type="button"
          onClick={() => onDelete(reading.id)}
          className="inline-flex h-9 items-center gap-2 rounded-md border border-red-200 px-3 text-sm font-medium text-red-600 transition hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/30"
          aria-label={`Delete water reading ${reading.id}`}
        >
          <Trash2 size={15} /> Delete
        </button>
      </div>
    </article>
  );
}

function ReadingValue({ label, value }) {
  return (
    <div className="rounded-xl bg-[#F3F7FA] p-3">
      <div className="flex items-center gap-1.5 text-xs text-slate-500">
        <Activity size={15} /> {label}
      </div>
      <p className="mt-2 break-words text-base font-figtree font-bold text-[#071D2B]">
        {value}
      </p>
    </div>
  );
}
