import { useQuery } from "@tanstack/react-query";
import { useQueryClient } from "@tanstack/react-query";
import { useParams } from "react-router";
import { Banknote, Receipt, Trash2 } from "lucide-react";
import Loader from "@/components/reusable/loading";
import axios from "@/lib/axios";
import { toast } from "sonner";
import AddPropertyCost from "./AdditionalCost";

export default function AdditionalCosts() {
  const { id } = useParams();
  const queryClient = useQueryClient();
  const {
    data: costs = [],
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ["PROPERTY_COSTS", { id }],
    queryFn: async () => {
      const { data } = await axios.get(`/api/property/costs/${id}`);
      return Array.isArray(data) ? data : data?.costs ?? [];
    },
    enabled: Boolean(id),
  });

  if (isLoading) {
    return <Loader message="Loading Additional Costs" />;
  }

  if (isError) {
    return (
      <div className="flex min-h-56 flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white px-6 py-10 text-center">
        <p className="font-figtree font-semibold text-[#071D2B]">
          Could not load additional costs
        </p>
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
    );
  }

  const handleDelete = async (costId) => {
    try {
      const { data } = await axios.delete(`/api/property/cost/${costId}`);
      if (data?.code === 3) {
        toast.error(data?.error || "Could not delete property cost.");
        return;
      }
      toast.success(data?.message || "Property cost deleted successfully.");
      await queryClient.invalidateQueries({ queryKey: ["PROPERTY_COSTS", { id }] });
    } catch (deleteError) {
      toast.error(
        deleteError.response?.data?.message ||
          "Failed to delete property cost. Please try again."
      );
    }
  };

  return (
    <div className="min-w-0 space-y-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-figtree font-semibold text-[#071D2B]">
            Property Additional Costs
          </h2>
          <p className="mt-1 text-sm font-figtree text-slate-500">
            View recurring and one-time costs recorded for this property.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 text-sm">
        <span className="rounded-lg bg-sky-50 px-3 py-2 font-figtree font-medium text-[#168FC5]">
          {costs.length} {costs.length === 1 ? "cost" : "costs"}
        </span>
      </div>

      {costs.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 2xl:grid-cols-3">
          {costs.map((cost) => (
            <CostCard key={cost.id} cost={cost} onDelete={handleDelete} />
          ))}
        </div>
      ) : (
        <div className="flex min-h-56 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-10 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-50 text-[#168FC5]">
            <Receipt size={24} />
          </div>
          <h3 className="mt-4 font-figtree font-semibold text-[#071D2B]">
            No additional costs yet
          </h3>
          <p className="mt-1 max-w-sm text-sm text-slate-500">
            Additional property expenses, such as security or cleaning, will
            appear here once added.
          </p>
        </div>
      )}
    </div>
  );
}

function CostCard({ cost, onDelete }) {
  const amount = Number(cost.cost ?? cost.amount ?? 0).toLocaleString("en-KE", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md sm:p-5">
      <div className="flex items-start gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-[#168FC5]">
          <Receipt size={22} />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-lg font-semibold font-figtree text-[#071D2B]">
            {cost.title || "Additional Cost"}
          </h3>
          <p className="mt-1 text-sm font-figtree text-slate-500">
            Cost ID: {cost.id}
          </p>
        </div>
      </div>

      <div className="mt-5 rounded-xl bg-[#F3F7FA] p-3">
        <div className="flex items-center gap-1.5 text-xs text-slate-500">
          <Banknote size={15} />
          Amount
        </div>
        <p className="mt-2 break-words text-xl font-figtree font-bold text-[#071D2B]">
          KES {amount}
        </p>
      </div>

      <div className="mt-4 flex justify-end gap-2 border-t border-slate-100 pt-4">
        <AddPropertyCost initialValue={cost} />
        <button
          type="button"
          onClick={() => onDelete(cost.id)}
          className="inline-flex h-9 items-center gap-2 rounded-md border border-red-200 px-3 text-sm font-medium text-red-600 transition hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/30"
          aria-label={`Delete ${cost.title || "additional cost"}`}
        >
          <Trash2 size={15} /> Delete
        </button>
      </div>
    </article>
  );
}
