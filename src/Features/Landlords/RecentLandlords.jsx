import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import axios from "@/lib/axios";
import LandlordCard from "./LandlordCard";

export default function RecentLandlords() {
  const { role } = useParams();
  const { data: landlords = [], isLoading, isError } = useQuery({
    queryKey: ["RECENT_LANDLORDS"],
    queryFn: async () => {
      const { data } = await axios.get("/api/recent/landlords");
      const items = Array.isArray(data)
        ? data
        : data?.data?.data ?? data?.data ?? data?.items ?? [];
      return Array.isArray(items) ? items.slice(0, 6) : [];
    },
  });

  return (
    <div>
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h2 className="font-sans text-xl font-bold text-[#071D2B]">Recent Landlords</h2>
          <p className="mt-1 font-figtree text-sm text-slate-500">Landlords recently added to your account</p>
        </div>
        <Link
          to={`/account/${role}/landlords`}
          className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-[#168FC5] hover:text-[#1179A8]"
        >
          View all <ArrowRight size={15} />
        </Link>
      </div>

      {isLoading ? (
        <p className="py-8 text-center text-sm text-slate-500">Loading landlords...</p>
      ) : isError ? (
        <p className="rounded-xl bg-red-50 px-4 py-6 text-center text-sm text-red-700">
          Could not load recent landlords.
        </p>
      ) : landlords.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {landlords.map((landlord) => (
            <LandlordCard key={landlord.id} landlord={landlord} />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-slate-200 px-4 py-8 text-center text-sm text-slate-500">
          No landlords added yet.
        </div>
      )}
    </div>
  );
}
