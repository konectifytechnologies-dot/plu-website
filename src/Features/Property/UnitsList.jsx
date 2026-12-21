import { useParams } from "react-router"
import { useQuery, useQueryClient } from "@tanstack/react-query"
import axios from "@/lib/axios"
import { abbreviateString } from "@/lib/utilFns"
import Loader from "@/components/reusable/loading"
import {
  Search,
  X,
  BedDouble,
  Banknote,
  DoorOpen,
  Building2,
  Users,
  Trash2,
} from "lucide-react";
import AddUnit from "../Landlords/AddUnit";
import { toast } from "sonner";

export default function UnitList(){
    const {id} = useParams()
    const queryClient = useQueryClient();
    const {data:units, isLoading} = useQuery({
        queryKey: ['PROPERTY_UNITS', {id}],
        queryFn: async()=> {
            const {data} = await axios.get(`/api/property/units/${id}`)
            return data;
        }
    })
    if(isLoading){
        return <Loader message="Loading Property Units" />
    }
    const handleDelete = async (unitId) => {
        try {
            const { data } = await axios.delete(`/api/unit/${unitId}`);
            if (data?.code === 3) {
                toast.error(data?.error || "Could not delete unit.");
                return;
            }
            toast.success(data?.message || "Unit deleted successfully.");
            await Promise.all([
                queryClient.invalidateQueries({ queryKey: ["PROPERTY_UNITS", { id }] }),
                queryClient.invalidateQueries({ queryKey: ["USER_PROPERTY", { id }] }),
            ]);
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to delete unit. Please try again.");
        }
    };
    return(
        <>
        <div className="min-w-0 space-y-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h2 className="text-lg font-figtree font-semibold text-[#071D2B]">Property Units</h2>
                    <p className="mt-1 text-sm text-slate-500 font-figtree">Manage and view the units in this property.</p>
                </div>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-sm">
                <span className="rounded-lg font-figtree bg-sky-50 px-3 py-2 font-medium text-[#168FC5]">{units.length} units</span>
            </div>
            {units.length > 0 ? (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 2xl:grid-cols-3">
                    {units.map((unit) => (
                        <UnitCard key={unit.id} unit={unit} onDelete={handleDelete} />
                    ))}
                </div>
            )
            : (
                <div className="flex min-h-56 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-10 text-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-50 text-[#168FC5]">
                        {<Building2 size={24} />}
                    </div>
                    <h3 className="mt-4 font-figtree font-semibold text-[#071D2B]">{"No units added yet"}</h3>
                </div>
            )}
        </div>
        </>
    )
}

const UnitStatus = ({ status }) => {
  const occupied = String(status || "").toLowerCase() === "occupied";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
        occupied
          ? "bg-emerald-50 text-emerald-700"
          : "bg-amber-50 text-amber-700"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          occupied ? "bg-emerald-500" : "bg-amber-500"
        }`}
      />
      {occupied ? "Occupied" : "Vacant"}
    </span>
  );
};

const UnitCard = ({ unit, onDelete }) => {
  const formatRent = (rent) =>
  `KES ${Number(rent || 0).toLocaleString("en-KE", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`;

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md sm:p-5">
      {/* Unit heading */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-[#168FC5]">
            <DoorOpen size={23} />
          </div>

          <div className="min-w-0">
            <h3 className="truncate text-xl font-semibold font-figtree text-[#071D2B]">
              {unit.property} : {unit.name || `Unit ${unit.id}`}
            </h3>
            {unit.tenant && <p className="mt-1 text-sm font-figtree text-slate-500">
              Tenant: {unit.tenant}
            </p>}
          </div>
        </div>

        <UnitStatus status={unit.status} />
      </div>

      {/* Unit details */}
      <div className="mt-5 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-[#F3F7FA] p-3">
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <BedDouble size={15} />
            Bedrooms
          </div>
          <p className="mt-2 text-lg font-figtree font-bold text-[#071D2B]">
            {unit.bedrooms ?? 0}
          </p>
        </div>

        <div className="rounded-xl bg-[#F3F7FA] p-3">
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <Banknote size={15} />
            Monthly Rent
          </div>
          <p className="mt-2 font-figtree break-words text-base font-bold text-[#071D2B]">
            {formatRent(unit.rent)}
          </p>
        </div>
      </div>

      {/* Tenant details, if occupied */}
      {String(unit.tenant).toLowerCase() === "occupied" && (
        <div className="mt-4 flex items-center gap-2 border-t border-slate-100 pt-3 text-sm text-slate-500">
          <Users size={16} className="shrink-0 text-[#168FC5]" />
          <span className="truncate font-figtree">
            {unit.tenant || unit.tenant || "Tenant assigned"}
          </span>
        </div>
      )}

      <div className="mt-4 flex justify-end gap-2 border-t border-slate-100 pt-4">
        <AddUnit initialValue={unit} />
        <button
          type="button"
          onClick={() => onDelete(unit.id)}
          className="inline-flex h-9 items-center gap-2 rounded-md border border-red-200 px-3 text-sm font-medium text-red-600 transition hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/30"
          aria-label={`Delete unit ${unit.name || unit.id}`}
        >
          <Trash2 size={15} /> Delete
        </button>
      </div>
    </article>
  );
};
